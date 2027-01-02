// DATEN: Attribute, Spieler, Teams, Formationen, Spielzüge, Deckungen. Keine Logik.

// ---------- Attribute (1–15, Bedeutung in docs/werte.md) ----------
const ATTR={spd:"Schnelligkeit",agi:"Agilität",fus:"Fußarbeit",spr:"Sprungkraft",str:"Kraft",aus:"Ausdauer",
 run:"Run Awareness",pas:"Pass Awareness",kon:"Konzentration",dis:"Disziplin",
 rbk:"Run Blocking",pbk:"Pass Blocking",prs:"Pass Rush",rst:"Run Stuffing",
 tck:"Tackling",cat:"Fangen",rte:"Route Running",cov:"Coverage",
 acc:"Genauigkeit kurz",acm:"Genauigkeit mittel",acd:"Genauigkeit tief",arm:"Wurfgeschwindigkeit",rel:"Wurftempo",
 kst:"Kickweite",kge:"Kickgenauigkeit",pst:"Puntweite",pge:"Puntplatzierung",hang:"Hangtime"};
// Reihenfolge im Spielerprofil
const GROUPS=[["Physis",["spd","agi","fus","spr","str","aus"]],
 ["Technik",["cat","rte","tck","cov","acc","acm","acd","arm","rel"]],
 ["Kicking",["kst","kge","pst","pge","hang"]],
 ["Blocking",["rbk","pbk","prs","rst"]],
 ["Mentalität",["run","pas","kon","dis"]]];

// ---------- Spieler ----------
const player=(name,nr,a,role,skills)=>({name,nr,a,role,skills});
const OFFP={
 P1:Object.assign(player("Frost",4,{spd:5,agi:6,fus:6,spr:6,str:6,aus:8,pst:10,pge:8,hang:8,cat:8,pbk:1,rbk:1,run:6,pas:6,kon:10,dis:10},"P",{coffin:1}),{art:"ausgewogen"}),
 P2:Object.assign(player("Varga",5,{spd:4,agi:5,fus:5,spr:5,str:8,aus:7,pst:14,pge:5,hang:9,cat:6,pbk:1,rbk:1,run:6,pas:6,kon:9,dis:8},"P",{coffin:1}),{art:"Kraft"}),
 P3:Object.assign(player("Lehmann",8,{spd:6,agi:8,fus:8,spr:6,str:4,aus:9,pst:7,pge:14,hang:12,cat:10,pbk:1,rbk:1,run:8,pas:8,kon:12,dis:11},"P",{coffin:1}),{art:"präzise, hohe Punts"}),
 K1:Object.assign(player("Reyes",3,{spd:5,agi:6,fus:7,spr:6,str:5,aus:8,kst:10,kge:11,kon:11,dis:10},"K",{ice:1}),{art:"ausgewogen"}),
 K2:Object.assign(player("Bauer",7,{spd:5,agi:5,fus:5,spr:5,str:8,aus:7,kst:15,kge:6,kon:8,dis:8},"K",{ice:1}),{art:"Kraft"}),
 K3:Object.assign(player("Ito",9,{spd:6,agi:8,fus:9,spr:7,str:3,aus:9,kst:6,kge:15,kon:13,dis:11},"K",{ice:1}),{art:"präzise"}),
 QB:player("Brandt",12,{spd:6,agi:8,fus:10,spr:7,str:6,aus:10, acc:11,acm:10,acd:9,arm:10,rel:10, run:6,pas:13,kon:13,dis:11},"",{spiral:1,quick:1,onrun:1,pocket:1,clutch:1,twomin:1,comeback:1,kapitaen:2}),
 QB2:player("Seidel",16,{spd:7,agi:7,fus:8,spr:6,str:6,aus:11, acc:9,acm:8,acd:7,arm:9,rel:9, run:6,pas:9,kon:10,dis:10},""),
 RB:player("Okafor",22,{spd:13,agi:11,fus:11,spr:10,str:10,aus:11, cat:10,rbk:6,pbk:5,rte:8, run:11,pas:6,kon:10,dis:8},"",{wirbel:1,cut:1,yac:2,redzone:1,haende:1}),
 FB:player("Huber",44,{spd:6,agi:5,fus:7,spr:6,str:11,aus:9, rbk:11,pbk:10,cat:5,rte:5, run:10,pas:6,kon:11,dis:11},"",{stiff:2,pull:1,kapitaen:1}),
 TE1:player("Lindner",87,{spd:8,agi:6,fus:9,spr:10,str:10,aus:9, cat:10,rbk:10,pbk:8,rte:10, run:10,pas:10,kon:11,dis:11},"",{stiff:1,traffic:1,drive:1,redzone:2,toetap:1}),
 TE2:player("Moreau",84,{spd:6,agi:5,fus:6,spr:8,str:11,aus:8, cat:6,rbk:11,pbk:10,rte:5, run:10,pas:6,kon:8,dis:10},"",{gunner:1}),
 WR1:player("Sommer",11,{spd:15,agi:10,fus:8,spr:12,str:3,aus:9, cat:10,rbk:3,rte:8, run:5,pas:8,kon:6,dis:6},"",{diving:1,yac:1,gunner:1}),
 WR2:player("Kaya",80,{spd:11,agi:11,fus:13,spr:11,str:6,aus:12, cat:13,rbk:6,rte:13, run:8,pas:11,kon:13,dis:11},"",{stiff:1,traffic:2,third:2,haende:1,toetap:1}),
 WR3:player("Petit",14,{spd:11,agi:15,fus:14,spr:10,str:3,aus:11, cat:11,rbk:3,rte:15, run:6,pas:13,kon:11,dis:10},"",{wirbel:2,onehand:1,twomin:1,retace:1}),
 WR4:player("Nowak",18,{spd:11,agi:8,fus:9,spr:12,str:6,aus:9, cat:8,rbk:8,rte:8, run:6,pas:8,kon:8,dis:8},"",{highpoint:2,redzone:1}),
 WR5:player("Jansen",83,{spd:13,agi:8,fus:7,spr:9,str:5,aus:7, cat:6,rbk:5,rte:6, run:5,pas:5,kon:6,dis:5}),
 OL1:player("Berger",72,{spd:5,agi:8,fus:10,spr:5,str:10,aus:9, rbk:8,pbk:13, run:10,pas:11,kon:10,dis:10},"LT",{mirror:2,second:1,lunge:1}),
 OL2:player("Adeyemi",66,{spd:6,agi:6,fus:8,spr:4,str:11,aus:8, rbk:13,pbk:8, run:11,pas:8,kon:10,dis:8},"LG",{anchor:2,pull:2}),
 OL3:player("Kraus",55,{spd:3,agi:3,fus:6,spr:3,str:11,aus:10, rbk:11,pbk:10, run:13,pas:15,kon:13,dis:13},"C",{punch:2,second:2,getlow:1}),
 OL4:player("Rossi",63,{spd:3,agi:1,fus:4,spr:2,str:15,aus:6, rbk:13,pbk:8, run:11,pas:6,kon:8,dis:6},"RG",{anchor:1,drive:2}),
 OL5:player("Weber",77,{spd:3,agi:5,fus:7,spr:4,str:13,aus:8, rbk:10,pbk:11, run:10,pas:8,kon:10,dis:10},"RT",{punch:1,mirror:1,flach:1,aufsteher:1}),
 // Ersatzbank: etwas schwächer, dafür ausdauernd
 RB2:player("Diaz",28,{spd:12,agi:10,fus:10,spr:10,str:8,aus:11, cat:9,rbk:5,pbk:5,rte:8, run:9,pas:6,kon:8,dis:8},"",{wirbel:1}),
 TE3:player("Brand",89,{spd:7,agi:6,fus:7,spr:8,str:9,aus:10, cat:8,rbk:9,pbk:8,rte:8, run:8,pas:8,kon:8,dis:8},"",{highpoint:1}),
 WR6:player("Okeke",85,{spd:12,agi:9,fus:9,spr:10,str:5,aus:11, cat:8,rbk:6,rte:8, run:6,pas:8,kon:8,dis:8},"",{traffic:1,yac:1,toetap:1}),
 OL6:player("Haas",70,{spd:4,agi:6,fus:7,spr:4,str:10,aus:9, rbk:9,pbk:9, run:8,pas:8,kon:8,dis:8},"T",{punch:1}),
 OL7:player("Mendy",68,{spd:5,agi:5,fus:5,spr:4,str:11,aus:9, rbk:10,pbk:8, run:8,pas:8,kon:8,dis:8},"G",{cut:2})};
const DEFP={
 DL1:player("Falk",91,{cov:1,spd:10,agi:10,fus:9,spr:9,str:10,aus:9, prs:11,rst:6,tck:8, run:8,pas:8,kon:8,dis:8},"DE",{swim:2,shed:1}),
 DL2:player("Tanaka",93,{cov:1,spd:3,agi:1,fus:3,spr:2,str:15,aus:5, prs:5,rst:13,tck:10, run:11,pas:5,kon:8,dis:10},"NT",{rip:2,deflect:1,shed:2,goalline:2,getlow:1}),
 DL3:player("Stein",97,{cov:1,spd:5,agi:5,fus:6,spr:7,str:13,aus:7, prs:10,rst:10,tck:10, run:8,pas:6,kon:8,dis:8},"DT",{club:2,deflect:2}),
 DL4:player("Diallo",99,{cov:1,spd:11,agi:11,fus:10,spr:11,str:8,aus:8, prs:13,rst:6,tck:8, run:8,pas:11,kon:10,dis:6},"DE",{spin:2,swim:1,third:1,lunge:1}),
 DL5:player("Voigt",95,{cov:1,spd:3,agi:3,fus:4,spr:4,str:11,aus:6, prs:6,rst:10,tck:8, run:6,pas:6,kon:6,dis:6},"DT",{deflect:1,blockart:1}),
 LB1:player("Arslan",52,{spd:11,agi:11,fus:10,spr:10,str:6,aus:10, prs:10,rst:8,tck:10,cov:10,cat:6, run:8,pas:10,kon:10,dis:8},"WILL",{swat:1,twomin:1}),
 LB2:player("Keller",54,{spd:8,agi:6,fus:8,spr:8,str:10,aus:12, prs:6,rst:11,tck:13,cov:8,cat:6, run:15,pas:11,kon:11,dis:13},"MIKE",{loose:1,wrap:2,hecht:1,hitstick:1,kapitaen:2}),
 LB3:player("Santos",58,{spd:8,agi:6,fus:7,spr:8,str:11,aus:9, prs:10,rst:11,tck:10,cov:6,cat:5, run:11,pas:6,kon:10,dis:10},"SAM",{club:1,shed:1,goalline:1,aufsteher:1,blockart:1}),
 LB4:player("Yilmaz",56,{spd:11,agi:10,fus:9,spr:10,str:10,aus:8, prs:13,rst:8,tck:10,cov:5,cat:5, run:8,pas:8,kon:8,dis:8},"OLB",{spin:1}),
 DB1:player("Winter",21,{spd:13,agi:11,fus:13,spr:12,str:5,aus:11, cov:11,tck:8,cat:8,rst:5, run:5,pas:11,kon:11,dis:8},"CB",{lockdown:2,clutch:1}),
 DB2:player("Mbeki",24,{spd:13,agi:13,fus:12,spr:13,str:5,aus:10, cov:10,tck:6,cat:10,rst:3, run:6,pas:10,kon:8,dis:5},"CB",{swat:2,hechtpd:1}),
 DB3:player("Schulz",31,{spd:10,agi:8,fus:8,spr:10,str:10,aus:9, cov:8,tck:11,cat:6,rst:11, run:13,pas:10,kon:10,dis:8},"SS",{loose:2,wrap:1,hitstick:1}),
 DB4:player("Lang",33,{spd:11,agi:10,fus:11,spr:11,str:6,aus:12, cov:11,tck:8,cat:11,rst:6, run:10,pas:15,kon:11,dis:13},"FS",{ballhawk:2,wrap:1,hecht:2,hechtpd:2,third:1,lunge:1}),
 DB5:player("Roth",29,{spd:11,agi:11,fus:11,spr:11,str:5,aus:9, cov:8,tck:6,cat:8,rst:5, run:5,pas:8,kon:8,dis:8},"CB",{swat:1,hecht:1,hechtpd:1}),
 DB6:player("Ivanov",26,{spd:11,agi:10,fus:10,spr:10,str:5,aus:8, cov:6,tck:6,cat:6,rst:5, run:5,pas:6,kon:6,dis:6},"CB"),
 DB7:player("Frank",38,{spd:10,agi:8,fus:8,spr:8,str:8,aus:8, cov:6,tck:10,cat:6,rst:10, run:8,pas:6,kon:8,dis:8},"SS"),
 DL6:player("Obi",90,{cov:1,spd:9,agi:8,fus:8,spr:8,str:9,aus:10, prs:9,rst:7,tck:8, run:8,pas:8,kon:8,dis:8},"DE",{swim:1}),
 DL7:player("Frey",94,{cov:1,spd:4,agi:3,fus:4,spr:3,str:12,aus:9, prs:6,rst:10,tck:9, run:8,pas:6,kon:8,dis:8},"DT",{club:1}),
 LB5:player("Koch",50,{spd:9,agi:8,fus:8,spr:8,str:9,aus:11, prs:8,rst:9,tck:9,cov:7,cat:5, run:8,pas:8,kon:8,dis:8},"LB",{wrap:1}),
 DB8:player("Diop",27,{spd:12,agi:11,fus:10,spr:11,str:5,aus:10, cov:8,tck:6,cat:7,rst:5, run:6,pas:8,kon:8,dis:8},"CB")};

// ---------- Körper: [Größe in cm, Gewicht in kg] ----------
const BODY={
 QB2:[188,98],P1:[188,98],P2:[193,106],P3:[183,86],K1:[183,88],K2:[191,104],K3:[178,82],
 QB:[191,101],RB:[180,98],RB2:[178,94],TE3:[193,113],WR6:[185,90],OL6:[196,140],OL7:[191,142],FB:[185,112],TE1:[196,115],TE2:[198,120],
 WR1:[183,84],WR2:[188,95],WR3:[178,83],WR4:[193,97],WR5:[185,87],
 OL1:[198,140],OL2:[193,143],OL3:[191,137],OL4:[196,152],OL5:[198,144],
 DL1:[196,121],DL2:[188,153],DL3:[193,141],DL4:[193,116],DL5:[191,139],
 LB1:[185,103],LB2:[188,112],LB3:[191,115],LB4:[193,113],
 DL6:[193,118],DL7:[188,140],LB5:[188,108],DB8:[180,84],
 DB1:[183,88],DB2:[180,86],DB3:[185,97],DB4:[183,91],DB5:[178,85],DB6:[188,89],DB7:[185,95]};

// ---------- Teams: Zu- und Abschläge je Positionsgruppe (kg: Gewicht), alle: auf jeden Wert jedes Spielers ----------
const TEAMS_O={
 falken:{name:"Falken (ausgeglichen)",kicker:"K1",punter:"P1",mod:{}},
 rammer:{name:"Rammböcke (Lauf)",buch:"rammer",kicker:"K2",punter:"P2",mod:{OL:{rbk:3,str:2,pbk:-2,kg:6},RB:{str:3,agi:-2,kg:7},FB:{rbk:3,kg:5},TE:{rbk:3,rte:-2,kg:4},QB:{acc:-3,acm:-3,acd:-3,arm:-2,pas:-3},WR:{spd:-2,cat:-2,rte:-2,rbk:3}}},
 sturm:{name:"Sturmvögel (Pass)",buch:"sturm",kicker:"K3",punter:"P3",mod:{QB:{acc:3,acm:3,acd:3,arm:3,rel:2,pas:2},WR:{spd:2,cat:2,rte:2,rbk:-2,kg:-3},OL:{pbk:2,rbk:-3,kg:-6},RB:{cat:3,str:-3,kg:-6},TE:{rbk:-3,cat:2,kg:-6}}},
 stars_kraft:{name:"All-Stars Kraft",kicker:"K2",punter:"P2",alle:3,mod:{OL:{str:2,kg:6},RB:{str:3,kg:7},FB:{str:2,kg:5},TE:{str:2,kg:4}}},
 stars_tempo:{name:"All-Stars Tempo",kicker:"K3",punter:"P3",alle:3,mod:{OL:{agi:2,kg:-6},RB:{spd:2,agi:2,kg:-6},WR:{spd:2,agi:2,kg:-3},QB:{rel:2}}},
 amateure:{name:"Amateure (schwach)",kicker:"K1",punter:"P1",alle:-3,mod:{}}};
const TEAMS_D={
 liga:{name:"Ausgeglichen",mod:{}},
 mauer:{name:"Die Mauer (gegen den Lauf)",buch:"mauer",mod:{DL:{rst:5,str:3,prs:-3,kg:8},LB:{rst:5,tck:3,cov:-3,kg:5},DB:{tck:3,rst:3,cov:-2,spd:-2,kg:3}}},
 jaeger:{name:"Die Jäger (Pass Rush)",buch:"jaeger",mod:{DL:{prs:3,spd:2,rst:-3,dis:-3,kg:-6},LB:{prs:3,spd:2,dis:-3,kg:-4},DB:{dis:-2}}},
 schatten:{name:"Die Schatten (Coverage)",buch:"schatten",mod:{DB:{cov:3,spd:2,cat:2,tck:-3},LB:{cov:3,rst:-3},DL:{str:-2,rst:-2}}},
 stars_kraft:{name:"All-Stars Kraft",alle:3,mod:{DL:{str:2,kg:8},LB:{tck:2,kg:5},DB:{tck:2,kg:3}}},
 stars_tempo:{name:"All-Stars Tempo",alle:3,mod:{DL:{spd:2,agi:2,kg:-6},LB:{spd:2,kg:-4},DB:{spd:2,cov:2}}},
 amateure:{name:"Amateure (schwach)",alle:-3,mod:{}}};

// ---------- Formationen: [Spieler, Reihen hinter der Line, Spalte] ----------
const OLINE=[["OL1",0,8],["OL2",0,9],["OL3",0,10],["OL4",0,11],["OL5",0,12]];
const unit=(...list)=>[...list,...OLINE];
const FORM=[[ // Offense, sortiert nach Anzahl Receiver
 ["I-Formation",unit(["QB",2,10],["RB",4,10],["FB",3,10],["TE1",0,13],["TE2",0,7],["WR1",0,1])],
 ["Jumbo",unit(["QB",2,10],["RB",4,10],["FB",3,12],["TE1",0,13],["TE2",0,14],["WR1",0,1])],
 ["Strong I",unit(["QB",2,10],["RB",4,10],["FB",3,12],["TE1",0,13],["WR1",0,1],["WR2",0,19])],
 ["Pro Set",unit(["QB",2,10],["RB",5,8],["FB",5,12],["TE1",0,13],["WR1",0,1],["WR2",0,19])],
 ["Ace",unit(["QB",2,10],["RB",4.5,10],["TE1",0,13],["TE2",0,7],["WR1",0,1],["WR2",0,19])],
 ["Twins",unit(["QB",2,10],["RB",4.5,10],["FB",3,12],["TE1",0,13],["WR1",0,1],["WR2",1,4])],
 ["Pistol",unit(["QB",3.5,10],["RB",5.5,10],["TE1",0,13],["WR1",0,1],["WR2",0,19],["WR3",1,4])],
 ["Shotgun Doubles",unit(["QB",5,10],["RB",5,12],["TE1",0,13],["WR1",0,1],["WR2",0,19],["WR3",1,4])],
 ["Trips",unit(["QB",5,10],["RB",5,8],["TE1",0,13],["WR1",0,1],["WR2",0,19],["WR3",1,16])],
 ["Bunch",unit(["QB",5,10],["RB",5,8],["TE1",1,15],["WR1",0,1],["WR2",0,16],["WR3",1,17])],
 ["Spread",unit(["QB",5,10],["RB",5,12],["WR1",0,1],["WR2",0,19],["WR3",1,4],["WR4",1,16])],
 ["Empty",unit(["QB",5,10],["WR1",0,1],["WR2",0,19],["WR3",1,4],["WR4",1,16],["WR5",1,6])],
 // ab hier neu dazugekommen; die Nummern bleiben, weil Favoriten sie speichern
 ["Singleback Jumbo",unit(["QB",2,10],["RB",4.5,10],["TE1",0,13],["TE2",0,7],["TE3",0,14],["WR1",0,1])],
 ["Split Gun",unit(["QB",5,10],["RB",5,8],["RB2",5,12],["TE1",0,13],["WR1",0,1],["WR2",0,19])],
 ["Quads",unit(["QB",5,10],["RB",5,8],["WR1",0,19],["WR2",1,17],["WR3",1,15],["WR4",0,14])],
 ["Wing-T",unit(["QB",2,10],["RB",4,10],["FB",4,8],["RB2",1,14],["TE1",0,13],["WR1",0,1])],
 ["Tackle Over",[["QB",2,10],["RB",4.5,10],["FB",3,12],["TE1",0,14],["TE2",0,8],["WR1",0,1],["OL2",0,9],["OL3",0,10],["OL4",0,11],["OL5",0,12],["OL1",0,13]]],
 ["Wishbone",unit(["QB",2,10],["RB",4,10],["FB",4.5,8],["RB2",4.5,12],["TE1",0,13],["WR1",0,1])],
 ["Diamond",unit(["QB",3.5,10],["RB",5.5,10],["FB",3.5,8],["TE2",3.5,12],["WR1",0,1],["WR2",0,19])],
 ["Wide Split Spread",[["QB",5,10],["RB",5,12],["WR1",0,1],["WR2",0,19],["WR3",1,4],["WR4",1,16],["OL1",0,7],["OL2",0,8.5],["OL3",0,10],["OL4",0,11.5],["OL5",0,13]]],
 // dritter Eintrag: wer hier in der Mitte läuft, wenn es nicht der RB ist
 ["Flexbone",unit(["QB",2,10],["FB",4,10],["RB",1,13.4],["RB2",1,6.6],["WR1",0,1],["WR2",0,19]),"FB"]
],[ // Defense
 ["Goal Line 5-3 (3 DB)",[["DL1",-1,7],["DL2",-1,8],["DL3",-1,10],["DL5",-1,12],["DL4",-1,13],["LB1",-3,8],["LB2",-3,10],["LB3",-3,12],["DB1",-2,1],["DB2",-2,19],["DB3",-6,10]]],
 ["Base 4-3 (4 DB)",[["DL1",-1,8],["DL2",-1,9],["DL3",-1,11],["DL4",-1,13],["LB1",-4,7],["LB2",-4,10],["LB3",-4,13],["DB1",-2,1],["DB2",-2,19],["DB3",-8,6],["DB4",-8,14]]],
 ["Aggressiv 4-3 (4 DB)",[["DL1",-1,8],["DL2",-1,9],["DL3",-1,11],["DL4",-1,13],["LB1",-1,7],["LB2",-1,10],["LB3",-1,12],["DB1",-1,1],["DB2",-1,19],["DB3",-2,4],["DB4",-7,10]]],
 ["Nickel 4-2 (5 DB)",[["DL1",-1,8],["DL2",-1,9],["DL3",-1,11],["DL4",-1,13],["LB1",-4,9],["LB2",-4,12],["DB1",-2,1],["DB2",-2,19],["DB3",-2,4],["DB4",-8,6],["DB5",-8,14]]],
 ["Dime 4-1 (6 DB)",[["DL1",-1,8],["DL2",-1,9],["DL3",-1,11],["DL4",-1,13],["LB1",-4,10],["DB1",-2,1],["DB2",-2,19],["DB3",-2,4],["DB4",-2,16],["DB5",-8,6],["DB6",-8,14]]],
 ["Prevent 3-1 (7 DB)",[["DL1",-1,8],["DL2",-1,10],["DL4",-1,12],["LB1",-6,10],["DB1",-6,1],["DB2",-6,19],["DB3",-6,4],["DB4",-6,16],["DB5",-10,6],["DB6",-12,9],["DB7",-10,14]]]
]];
// welche Defense der Computer meist gegen welche Offense-Formation stellt
const DEF_ANSWER=[0,0,1,1,1,1,3,3,3,3,4,5,0,3,4,1,1,1,1,4,1];

// ---------- Routen: Wegpunkte relativ zum Start, d zeigt nach außen ----------
const ROUTES={
 Go:d=>[[0,-22]], Slant:d=>[[0,-2],[-d*7,-9]], "Quick Slant":d=>[[0,-1.4],[-d*5,-5]], Out:d=>[[0,-5],[d*5,-5]], Curl:d=>[[0,-7],[0,-5.5]],
 Flat:d=>[[d*5,-3]], Cross:d=>[[0,-5],[-d*14,-6]], Post:d=>[[0,-8],[-d*5,-17]], Screen:d=>[[d*6,-.5]], "TE Screen":d=>[[-d*.6,1.4],[d*1.5,1.6]], Bubble:d=>[[d*.4,.8],[d*2.2,.7]],
 Dig:d=>[[0,-5],[-d*7,-5]], Hitch:d=>[[0,-3],[0,-2.5]], Swing:d=>[[d*4,-3],[d*5,-7]],
 Comeback:d=>[[0,-7],[d*1.5,-5]], Corner:d=>[[0,-5],[d*4,-9]],
 Fade:d=>[[d*2,-7],[d*1,-13]], Wheel:d=>[[d*4,-1],[d*1.5,-14]], Over:d=>[[0,-6],[-d*6,-4],[-d*7,-2]], Drag:d=>[[-d*1,-2],[-d*13,-1]],
 "Deep Out":d=>[[0,-8],[d*5,0]], "Post-Corner":d=>[[0,-7],[-d*2,-3],[d*5,-8]], "Slant-and-Go":d=>[[-d*2,-4],[0,-14]],
 "Stop-and-Go":d=>[[0,-4],[0,1],[0,-16]], Chip:d=>[[d*4,0],[d*5,-3]], Block:null};

// ---------- Playbook: Konzepte, die zu Formationen kombiniert werden ----------
// form = Index in FORM[0]; first = frühester Zeitpunkt für die Passfrage
// gaps = wählbare Laufrichtungen [Name, Spalte]; pull = wer bei dieser Richtung wohin pullt
const CONCEPTS={
 zone:{name:"Inside Zone",cat:"Lauf",type:"run",tip:"Du wählst die Lücke in der Mitte. Für kurze Distanz.",gaps:[["Links innen",9],["Mitte",10.5],["Rechts innen",12]]},
 ozone:{name:"Outside Zone",cat:"Lauf",type:"run",tip:"Breiter Lauf hinter der ganzen Line.",gaps:[["Außen links",6],["Außen rechts",15]]},
 power:{name:"Power",cat:"Lauf",type:"run",tip:"Ein Guard pullt zur gewählten Seite, der Fullback führt an.",gaps:[["Power links",10.3],["Power rechts",10.7]],start:1,
  pull:x=>x>10.5?{OL2:x,FB:x+.5}:{OL4:x,FB:x-.5}},
 counter:{name:"Counter",cat:"Lauf",type:"run",tip:"Guard und Tackle pullen gemeinsam zur gewählten Seite.",gaps:[["Counter links",7.5],["Counter rechts",13.5]],
  pull:x=>x>10.5?{OL2:x,OL1:x-1.2}:{OL4:x,OL5:x+1.2}},
 toss:{name:"Toss Sweep",cat:"Lauf",type:"toss",tip:"Schnell nach außen. Der Toss kann misslingen.",gaps:[["Toss links",3.5],["Toss rechts",17.5]]},
 quick:{name:"Quick Game",cat:"Kurzer Pass",type:"pass",first:8,tip:"Kurze Wege, schnell werfen.",routes:{WR1:"Slant",WR2:"Slant",WR3:"Hitch",WR4:"Hitch",WR5:"Flat",TE1:"Flat"}},
 slant:{name:"Slant und Flat",cat:"Kurzer Pass",type:"pass",first:9,tip:"Schneller Wurf gegen den Blitz.",routes:{WR1:"Slant",WR2:"Slant",WR3:"Flat",TE1:"Flat",FB:"Flat"}},
 qslant:{name:"Quick Slants",cat:"Kurzer Pass",type:"pass",first:6,tip:"Ein Antritt, dann sofort nach innen. Der schnellste Wurf im Buch.",routes:{WR1:"Quick Slant",WR2:"Quick Slant",WR3:"Quick Slant",WR4:"Quick Slant",TE1:"Flat",RB:"Swing"}},
 hitch:{name:"Hitches",cat:"Kurzer Pass",type:"pass",first:8,tip:"Alle drehen sich früh um. Gut gegen tiefe Zonen.",routes:{WR1:"Hitch",WR2:"Hitch",WR3:"Hitch",WR4:"Hitch",WR5:"Hitch",TE1:"Hitch",RB:"Swing"}},
 mesh:{name:"Mesh",cat:"Kurzer Pass",type:"pass",first:13,tip:"Receiver kreuzen. Gut gegen Manndeckung.",routes:{WR1:"Curl",WR2:"Curl",WR3:"Cross",WR4:"Cross",TE1:"Cross",RB:"Swing"}},
 screen:{name:"Screen",cat:"Kurzer Pass",type:"pass",first:9,screen:true,tip:"Die Line lässt die Rusher durch und blockt für den RB.",routes:{WR1:"Go",WR2:"Go",WR3:"Go",WR4:"Go",RB:"Screen"}},
 dig:{name:"Dig und Post",cat:"Mittlerer Pass",type:"pass",first:13,tip:"Dig nach innen, Post dahinter.",routes:{WR1:"Dig",WR2:"Post",WR3:"Out",TE1:"Flat"}},
 comeback:{name:"Comeback",cat:"Mittlerer Pass",type:"pass",first:13,tip:"Außen umdrehen. Gut gegen Cover 3 und 4.",routes:{WR1:"Comeback",WR2:"Comeback",WR3:"Dig",TE1:"Flat"}},
 smash:{name:"Smash",cat:"Mittlerer Pass",type:"pass",first:13,tip:"Curl außen, Corner dahinter. Gut gegen Cover 2.",routes:{WR1:"Curl",WR2:"Curl",WR3:"Corner",WR4:"Corner",TE1:"Corner",WR5:"Dig"}},
 flood:{name:"Flood",cat:"Mittlerer Pass",type:"pass",first:13,tip:"Drei Höhen auf einer Seite. Überlädt Zonen.",routes:{WR1:"Comeback",WR2:"Go",WR3:"Corner",TE1:"Out",RB:"Swing",FB:"Flat"}},
 boot:{name:"Play Action Corner",cat:"Mittlerer Pass",type:"pass",first:14,fake:true,tip:"Antäuschen und zur Corner werfen.",routes:{WR1:"Corner",WR2:"Comeback",TE1:"Dig",TE2:"Flat",RB:"Fake"}},
 verts:{name:"Four Verticals",cat:"Tiefer Pass",type:"pass",first:14,tip:"Alle tief. Gut gegen Cover 3, braucht Zeit.",routes:{WR1:"Go",WR2:"Go",WR3:"Go",WR4:"Go",TE1:"Go"}},
 shot:{name:"Post und Go",cat:"Tiefer Pass",type:"pass",first:14,tip:"Zwei tiefe Routen, eine sichere darunter.",routes:{WR1:"Post",WR2:"Go",WR3:"Dig",WR4:"Go",WR5:"Flat",TE1:"Flat"}},
 pa:{name:"Play Action",cat:"Tiefer Pass",type:"pass",first:12,fake:true,tip:"Lauf antäuschen. Wirkt besser nach echten Läufen.",routes:{WR1:"Go",WR2:"Dig",TE1:"Out",RB:"Fake"}}};
// mittlere und tiefe Pässe, in eigenen Zeilen, damit sie sich leicht erweitern lassen
const M=(name,tip,routes,extra)=>({name,cat:"Mittlerer Pass",type:"pass",first:13,tip,routes,...extra});
const T=(name,tip,routes,extra)=>({name,cat:"Tiefer Pass",type:"pass",first:15,tip,routes,...extra});
Object.assign(CONCEPTS,{
 levels:M("Levels","Zwei Höhen nach innen. Gut gegen Cover 2.",{WR1:"Dig",WR2:"Dig",WR3:"Drag",WR4:"Drag",TE1:"Curl",RB:"Flat"}),
 sail:M("Sail","Tief, mittel und flach auf derselben Seite.",{WR1:"Go",WR2:"Dig",WR3:"Deep Out",WR4:"Curl",TE1:"Deep Out",RB:"Flat"}),
 curlflat:M("Curl und Flat","Sicherer Klassiker gegen Zonen.",{WR1:"Curl",WR2:"Curl",WR3:"Flat",WR4:"Curl",WR5:"Flat",TE1:"Flat",RB:"Swing"}),
 outs:M("Deep Outs","An die Seitenlinie. Gut, um die Uhr anzuhalten.",{WR1:"Deep Out",WR2:"Deep Out",WR3:"Dig",WR4:"Dig",TE1:"Curl",RB:"Swing"}),
 cross:M("Deep Crossers","Lange Kreuzrouten. Gut gegen Manndeckung.",{WR1:"Over",WR2:"Dig",WR3:"Post",WR4:"Over",TE1:"Over",TE2:"Flat",FB:"Flat",RB:"Flat"}),
 paover:M("PA Crossers","Antäuschen, dann quer hinter die Linebacker.",{WR1:"Over",WR2:"Post",WR3:"Drag",TE1:"Drag",TE2:"Over",RB:"Fake"},{fake:true}),
 fade:T("Fades","Hoch und außen. Für große Receiver an der Linie.",{WR1:"Fade",WR2:"Fade",WR3:"Go",WR4:"Go",WR5:"Curl",TE1:"Curl",RB:"Swing"}),
 wheel:T("Post-Wheel","Post zieht die Deckung innen, Wheel läuft außen tief.",{WR1:"Post",WR2:"Dig",WR3:"Wheel",WR4:"Post",TE1:"Flat",RB:"Wheel"}),
 sluggo:T("Slant-and-Go","Doppelbewegung. Braucht Zeit, schlägt enge Deckung.",{WR1:"Slant-and-Go",WR2:"Slant-and-Go",WR3:"Curl",WR4:"Curl",TE1:"Flat",RB:"Flat"}),
 stopgo:T("Stop-and-Go","Anhalten antäuschen, dann tief.",{WR1:"Stop-and-Go",WR2:"Stop-and-Go",WR3:"Out",WR4:"Out",TE1:"Out",RB:"Flat"},{first:19}),
 pcorner:T("Post-Corner","Erst nach innen täuschen, dann zur Ecke.",{WR1:"Post-Corner",WR2:"Dig",WR3:"Post-Corner",WR4:"Curl",TE1:"Out",TE2:"Flat",FB:"Flat",RB:"Swing"}),
 mills:T("Mills","Dig lockt den Safety, Post dahinter.",{WR1:"Post",WR2:"Go",WR3:"Dig",WR4:"Dig",TE1:"Dig",TE2:"Flat",RB:"Swing"}),
 yankee:T("Yankee","Play Action mit tiefer Post und Crosser.",{WR1:"Post",WR2:"Over",TE1:"Over",TE2:"Drag",RB:"Fake"},{fake:true,first:14}),
 chiphitch:{name:"Chip und Hitches",cat:"Kurzer Pass",type:"pass",first:12,tip:"Der RB stößt den Edge Rusher an und wird dann zur Anspielstation. Vorsicht: Hinter dem QB ist es ein Rückpass.",routes:{WR1:"Hitch",WR2:"Hitch",WR3:"Hitch",WR4:"Hitch",TE1:"Hitch",RB:"Chip"}},
 chipsmash:M("Chip Smash","Mehr Zeit gegen den Edge Rush durch den Chip, Curl und Corner darüber.",{WR1:"Curl",WR2:"Curl",WR3:"Corner",WR4:"Corner",TE1:"Corner",RB:"Chip"},{first:15})});
// Trickläufe
Object.assign(CONCEPTS,{
 draw:{name:"Draw",cat:"Lauf",type:"run",draw:true,tip:"Der QB geht zurück wie beim Pass und übergibt spät. Gut gegen Pass Rush, bei langem Weg.",
  gaps:[["Links innen",9],["Mitte",10.5],["Rechts innen",12]],routes:{WR1:"Go",WR2:"Go",WR3:"Go",WR4:"Go",TE1:"Go"}},
 reverse:{name:"Reverse",cat:"Lauf",type:"run",reverse:true,tip:"Der RB läuft zur einen Seite und gibt den Ball an einen entgegenkommenden Receiver. Viel Raum oder großer Verlust.",
  gaps:[["Reverse nach links",3.5],["Reverse nach rechts",17.5]]},
 option:{name:"Triple Option",cat:"Lauf",type:"run",option:true,tip:"Drei Läufer, ein Spielzug: Fullback, QB oder Pitch nach außen. Du liest den freien Verteidiger.",
  gaps:[["Option links",9.4],["Option rechts",11.6]],start:1}});
// Screens: screen = wer den Ball bekommt und für wen die Line nach außen zieht; bubble = die anderen Receiver blocken vor ihm
Object.assign(CONCEPTS,{
 tescreen:{name:"TE Screen",cat:"Kurzer Pass",type:"pass",first:11,screen:"TE1",tip:"Der Tight End blockt kurz an und löst sich dann hinter die Line. Gut gegen Zonen.",routes:{TE1:"TE Screen",WR1:"Go",WR2:"Go",WR3:"Go",RB:"Block"}},
 bubble:{name:"Bubble Screen",cat:"Kurzer Pass",type:"pass",first:4,bubble:"WR3",tip:"Sofort raus auf den inneren Receiver, die anderen blocken. Gut gegen Zonen, schlecht gegen enge Manndeckung.",routes:{WR3:"Bubble"}}});
// in welchen Formationen (Nummern wie in FORM[0]) es sie gibt: Draw braucht den RB, der Reverse Receiver auf beiden Seiten
const TRICKS={draw:[3,6,7,8,9,10,13,14,19],reverse:[2,3,4,6,7,8,9,10,18,19],tescreen:[0,1,2,4,5,7,12,16],bubble:[6,7,8,9,10,11,14,19],option:[20]};
const HEAVY="zone ozone power counter toss slant qslant dig boot pa cross paover pcorner yankee",
 UNDER="zone ozone counter toss quick slant qslant dig comeback pa boot chiphitch chipsmash levels sail curlflat outs cross paover sluggo mills pcorner yankee",
 GUN="zone ozone counter slant qslant hitch mesh screen chiphitch chipsmash comeback smash flood verts shot levels sail curlflat outs cross fade wheel sluggo stopgo pcorner mills";
// welche Konzepte zu welcher Formation gehören, in der Reihenfolge von FORM[0]
const BOOK=[HEAVY,"zone ozone power counter toss slant qslant boot pa",HEAVY+" comeback curlflat outs mills stopgo","zone ozone power toss slant qslant screen dig flood pa curlflat outs sail paover mills yankee",UNDER,UNDER,
 "zone ozone power toss slant qslant screen comeback flood pa verts levels sail curlflat outs cross fade wheel sluggo mills",GUN,GUN,GUN,
 "zone counter quick qslant mesh screen chiphitch chipsmash comeback smash verts shot levels sail curlflat outs cross fade wheel sluggo stopgo pcorner mills","quick qslant hitch mesh smash flood verts shot levels sail curlflat outs cross fade sluggo stopgo pcorner mills",
 "zone ozone counter toss slant qslant dig boot pa cross paover pcorner yankee","zone ozone slant qslant mesh screen dig flood shot levels sail curlflat outs cross wheel mills",
 "zone counter quick qslant mesh screen comeback smash verts shot levels sail curlflat outs cross fade wheel stopgo mills","zone ozone power counter slant dig boot pa cross paover pcorner yankee",
 "zone ozone power toss slant qslant dig boot pa cross paover yankee","zone ozone power counter slant qslant dig boot pa cross paover mills yankee",
 "zone ozone power counter toss slant qslant boot pa paover flood cross wheel mills yankee","zone ozone counter quick qslant mesh screen comeback smash verts shot levels sail curlflat outs cross fade wheel sluggo stopgo pcorner mills","zone counter slant qslant dig boot pa cross fade wheel paover mills yankee"];
// der zweite Back ergänzt die Route des ersten: kurz über die Mitte oder außen tief; beim Play Action geht er in die Flat, beim Screen blockt er
const ROUTE_RB2={Fake:"Flat",Screen:"Block",Swing:"Curl",Flat:"Wheel"};
const mitRb2=(c,form)=>c.routes?.RB&&FORM[0][form][1].some(([id])=>id=="RB2")?{routes:{...c.routes,...FORM[0][form][2]&&c.routes.RB=="Fake"?{RB:"Wheel"}:{},RB2:ROUTE_RB2[c.routes.RB]||c.routes.RB}}:{};
// Progression: in dieser Reihenfolge sieht der QB seine Receiver an (js/blick.js). Wer in der Formation fehlt, fällt weg
const READS=Object.fromEntries(Object.entries({
 quick:"WR1 WR3 TE1 WR2 WR5 WR4",slant:"WR1 WR2 TE1 WR3 FB",qslant:"WR1 WR3 WR2 TE1 WR4 RB",hitch:"WR3 WR1 TE1 WR2 WR4 WR5 RB",
 mesh:"WR3 WR4 TE1 WR1 WR2 RB",screen:"RB",dig:"WR1 WR2 WR3 TE1",comeback:"WR1 WR3 WR2 TE1",smash:"WR3 WR1 TE1 WR4 WR2 WR5",
 flood:"WR3 WR1 TE1 WR2 FB RB",boot:"WR1 TE1 WR2 TE2",verts:"WR3 TE1 WR1 WR2 WR4",shot:"WR1 WR2 WR3 WR4 TE1 WR5",pa:"WR1 WR2 TE1",
 levels:"WR3 WR1 TE1 WR4 WR2 RB",sail:"WR3 WR2 WR4 WR1 TE1 RB",curlflat:"WR1 TE1 WR3 WR2 WR4 WR5 RB",outs:"WR1 WR2 WR3 WR4 TE1 RB",
 cross:"WR1 WR4 TE1 WR2 WR3 TE2 RB FB",paover:"WR1 TE2 WR2 WR3 TE1",fade:"WR1 WR2 WR3 WR4 TE1 WR5 RB",wheel:"WR1 WR3 RB WR4 WR2 TE1",
 sluggo:"WR1 WR2 WR3 WR4 TE1 RB",stopgo:"WR1 WR2 WR3 WR4 TE1 RB",pcorner:"WR1 WR3 WR2 WR4 TE1 RB TE2 FB",mills:"WR1 WR3 WR4 TE1 WR2 TE2 RB",
 yankee:"WR1 WR2 TE1 TE2",chiphitch:"WR3 WR1 TE1 WR2 WR4 RB",chipsmash:"WR3 WR1 TE1 WR4 WR2 RB",tescreen:"TE1",bubble:"WR3"}).map(([k,v])=>[k,v.split(" ")]));
const CATS=["Lauf","Kurzer Pass","Mittlerer Pass","Tiefer Pass"];
const PLAYS=BOOK.flatMap((list,form)=>{const ids=[...list.split(" "),...Object.keys(TRICKS).filter(k=>TRICKS[k].includes(form))];
 return Object.keys(CONCEPTS).filter(k=>ids.includes(k)).map(k=>({...CONCEPTS[k],...mitRb2(CONCEPTS[k],form),id:form+"."+k,concept:k,form}))});

// ---------- Deckungen ----------
const CALLS={c2:"Cover 2",c3:"Cover 3",c4:"Cover 4",man:"Mann",blitz:"Blitz",runfit:"Run Fit"};
// Bluffs: die Defense zeigt etwas anderes, als sie spielt
const BLUFFS={show:"Show Blitz",hidden:"Getarnter Blitz",shell:"Getarnte Deckung"};
const CALL_POOL={long:["c4","c4","c3","c3","c2","man","blitz"],short:["man","man","blitz","c2","c2","c3","c4"]};
// Zonen: [Spalte, Kästchen hinter der Line, tief]
const ZONES={
 c2:[[5,10,1],[16,10,1],[2,2.5],[6.5,4],[10.5,5],[14.5,4],[19,2.5]],
 c3:[[3.5,11,1],[10.5,12,1],[17.5,11,1],[3,4],[8,4.5],[13,4.5],[18,4]],
 c4:[[2.5,10,1],[8,10,1],[13,10,1],[18.5,10,1],[5,4],[10.5,4],[16,4]],
 c6:[[5,10,1],[13,10,1],[18.5,10,1],[2.5,3],[7,4],[11.5,4],[16,4]]};
// welche Deckung der QB beim Verlesen für die echte hält
const MISREAD={c2:"c4",c4:"c2",c3:"man",man:"c3",blitz:"man",runfit:"c3"};
const COVERS={
 c0:["Cover 0","Kein tiefer Schutz, alle Freien stürmen."],c1:["Cover 1","Manndeckung mit freiem Safety."],
 c2:["Cover 2","Zwei tiefe Hälften, Flats besetzt."],c2man:["2 Man Under","Zwei tiefe Safeties, darunter eng am Mann."],
 c3:["Cover 3","Drei tiefe Zonen, solide gegen den Lauf."],c4:["Cover 4","Vier tiefe Zonen gegen lange Pässe."],
 c6:["Cover 6","Links tiefe Hälfte, rechts zwei Viertel."],runfit:["Run Fit","Alles auf den Lauf. Anfällig für Play Action."]};
// Fronts für deine Defense: [Spieler, Reihen vor der Line (negativ), Spalte]
const FRONTS={
 "43":{name:"4-3",list:FORM[1][1][1]},
 "43o":{name:"4-3 Over",list:FORM[1][1][1],shift:.7},
 "43u":{name:"4-3 Under",list:FORM[1][1][1],shift:-.7},
 "34":{name:"3-4",linie:{LB1:5.8,LB4:15.2},list:[["DL1",-1,8],["DL2",-1,10],["DL4",-1,12],["LB1",-1,6],["LB4",-1,15],["LB2",-4,9],["LB3",-4,12],["DB1",-2,1],["DB2",-2,19],["DB3",-8,6],["DB4",-8,14]]},
 "42":{name:"Nickel 4-2",list:FORM[1][3][1]},
 "33":{name:"Nickel 3-3",list:[["DL1",-1,8],["DL2",-1,10],["DL4",-1,12],["LB1",-4,7],["LB2",-4,10],["LB3",-4,13],["DB1",-2,1],["DB2",-2,19],["DB5",-2,4],["DB3",-8,6],["DB4",-8,14]]},
 dime:{name:"Dime",list:FORM[1][4][1]},
 goal:{name:"Goal Line",list:FORM[1][0][1]},
 prev:{name:"Prevent",list:FORM[1][5][1]},
 // linie = Linebacker direkt an der Line [Spalte], mit = wer von ihnen immer stürmt, weit = so weit rücken die Ends nach außen
 "46":{name:"46",linie:{LB3:14.6,LB1:15.8},mit:["LB3"],list:[["DL1",-1,7],["DL2",-1,9],["DL3",-1,10],["DL4",-1,11],["LB1",-1,15],["LB2",-4,10],["LB3",-1,14],["DB1",-2,1],["DB2",-2,19],["DB3",-3,7],["DB4",-8,10]]},
 tite:{name:"3-4 Tite",linie:{LB1:5.8,LB4:15.2},mit:["LB4"],list:[["DL1",-1,8.6],["DL2",-1,10],["DL3",-1,11.4],["LB1",-1,6],["LB4",-1,15],["LB2",-4,9],["LB3",-4,12],["DB1",-2,1],["DB2",-2,19],["DB3",-8,6],["DB4",-8,14]]},
 "335":{name:"3-3-5 Drei Safeties",list:[["DL1",-1,8],["DL2",-1,10],["DL4",-1,12],["LB1",-4,7],["LB2",-4,10],["LB3",-4,13],["DB1",-2,1],["DB2",-2,19],["DB3",-8,5],["DB4",-8,10],["DB7",-8,15]]},
 "155":{name:"Nickel 1-5-5",linie:{LB1:6,LB3:8.5,LB5:12.5,LB4:15},mit:3,list:[["DL2",-1,10],["LB1",-1,6],["LB3",-1,8.5],["LB5",-1,12.5],["LB4",-1,15],["LB2",-4,10],["DB1",-2,1],["DB2",-2,19],["DB5",-2,4],["DB3",-8,6],["DB4",-8,14]]},
 wide9:{name:"Wide 9",weit:1.2,list:FORM[1][1][1]},
 "52":{name:"5-2",list:[["DL1",-1,7],["DL3",-1,8.5],["DL2",-1,10],["DL5",-1,11.5],["DL4",-1,13],["LB2",-4,9],["LB3",-4,12],["DB1",-2,1],["DB2",-2,19],["DB3",-8,6],["DB4",-8,14]]},
 "326":{name:"Dime 3-2-6",list:[["DL1",-1,8],["DL3",-1,10],["DL4",-1,12],["LB1",-4,9],["LB2",-4,12],["DB1",-2,1],["DB2",-2,19],["DB5",-2,4],["DB8",-2,16],["DB3",-8,6],["DB4",-8,14]]},
 "245":{name:"Nickel 2-4-5",linie:{LB1:6,LB4:15},mit:["LB1","LB4"],list:[["DL3",-1,9],["DL2",-1,11],["LB1",-1,6],["LB4",-1,15],["LB2",-4,9],["LB3",-4,12],["DB1",-2,1],["DB2",-2,19],["DB5",-2,4],["DB3",-8,6],["DB4",-8,14]]},
 quarter:{name:"Quarter 4-0-7",list:[["DL1",-1,8],["DL2",-1,9],["DL3",-1,11],["DL4",-1,13],["DB1",-2,1],["DB2",-2,19],["DB5",-2,4],["DB8",-2,16],["DB7",-4,10],["DB3",-8,6],["DB4",-8,14]]}};
const MOVES={speed:"Speed Rush",bull:"Bull Rush",inside:"Inside Counter"};
