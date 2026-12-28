// DATEN: Attribute, Spieler, Teams, Formationen, Spielzüge, Deckungen. Keine Logik.

// ---------- Attribute (1–10) ----------
const ATTR={spd:"Schnelligkeit",agi:"Agilität",str:"Kraft",
 run:"Run Awareness",pas:"Pass Awareness",kon:"Konzentration",dis:"Disziplin",
 rbk:"Run Blocking",pbk:"Pass Blocking",prs:"Pass Rush",rst:"Run Stuffing",
 tck:"Tackling",cat:"Fangen",rte:"Route Running",cov:"Coverage",
 acc:"Genauigkeit",arm:"Wurfgeschwindigkeit",rel:"Wurftempo"};
// Reihenfolge im Spielerprofil
const GROUPS=[["Physis",["spd","agi","str"]],
 ["Technik",["cat","rte","tck","cov","acc","arm","rel"]],
 ["Blocking",["rbk","pbk","prs","rst"]],
 ["Mentalität",["run","pas","kon","dis"]]];

// ---------- Spieler ----------
const player=(name,nr,a,role)=>({name,nr,a,role});
const OFFP={
 QB:player("Brandt",12,{spd:5,agi:6,str:5, acc:7,arm:7,rel:7, run:5,pas:9,kon:9,dis:8}),
 RB:player("Okafor",22,{spd:9,agi:8,str:7, cat:7,rbk:5,pbk:4,rte:6, run:8,pas:5,kon:7,dis:6}),
 FB:player("Huber",44,{spd:5,agi:4,str:8, rbk:8,pbk:7,cat:4,rte:4, run:7,pas:5,kon:8,dis:8}),
 TE1:player("Lindner",87,{spd:6,agi:5,str:7, cat:7,rbk:7,pbk:6,rte:7, run:7,pas:7,kon:8,dis:8}),
 TE2:player("Moreau",84,{spd:5,agi:4,str:8, cat:5,rbk:8,pbk:7,rte:4, run:7,pas:5,kon:6,dis:7}),
 WR1:player("Sommer",11,{spd:10,agi:7,str:3, cat:7,rbk:3,rte:6, run:4,pas:6,kon:5,dis:5}),
 WR2:player("Kaya",80,{spd:8,agi:8,str:5, cat:9,rbk:5,rte:9, run:6,pas:8,kon:9,dis:8}),
 WR3:player("Petit",14,{spd:8,agi:10,str:3, cat:8,rbk:3,rte:10, run:5,pas:9,kon:8,dis:7}),
 WR4:player("Nowak",18,{spd:8,agi:6,str:5, cat:6,rbk:6,rte:6, run:5,pas:6,kon:6,dis:6}),
 WR5:player("Jansen",83,{spd:9,agi:6,str:4, cat:5,rbk:4,rte:5, run:4,pas:4,kon:5,dis:4}),
 OL1:player("Berger",72,{spd:4,agi:6,str:7, rbk:6,pbk:9, run:7,pas:8,kon:7,dis:7},"LT"),
 OL2:player("Adeyemi",66,{spd:5,agi:5,str:8, rbk:9,pbk:6, run:8,pas:6,kon:7,dis:6},"LG"),
 OL3:player("Kraus",55,{spd:3,agi:3,str:8, rbk:8,pbk:7, run:9,pas:10,kon:9,dis:9},"C"),
 OL4:player("Rossi",63,{spd:3,agi:2,str:10, rbk:9,pbk:6, run:8,pas:5,kon:6,dis:5},"RG"),
 OL5:player("Weber",77,{spd:3,agi:4,str:9, rbk:7,pbk:8, run:7,pas:6,kon:7,dis:7},"RT")};
const DEFP={
 DL1:player("Falk",91,{spd:7,agi:7,str:7, prs:8,rst:5,tck:6, run:6,pas:6,kon:6,dis:6},"DE"),
 DL2:player("Tanaka",93,{spd:3,agi:2,str:10, prs:4,rst:9,tck:7, run:8,pas:4,kon:6,dis:7},"NT"),
 DL3:player("Stein",97,{spd:4,agi:4,str:9, prs:7,rst:7,tck:7, run:6,pas:5,kon:6,dis:6},"DT"),
 DL4:player("Diallo",99,{spd:8,agi:8,str:6, prs:9,rst:5,tck:6, run:6,pas:8,kon:7,dis:5},"DE"),
 DL5:player("Voigt",95,{spd:3,agi:3,str:8, prs:5,rst:7,tck:6, run:5,pas:5,kon:5,dis:5},"DT"),
 LB1:player("Arslan",52,{spd:8,agi:8,str:5, prs:7,rst:6,tck:7,cov:7,cat:5, run:6,pas:7,kon:7,dis:6},"WILL"),
 LB2:player("Keller",54,{spd:6,agi:5,str:7, prs:5,rst:8,tck:9,cov:6,cat:5, run:10,pas:8,kon:8,dis:9},"MIKE"),
 LB3:player("Santos",58,{spd:6,agi:5,str:8, prs:7,rst:8,tck:7,cov:5,cat:4, run:8,pas:5,kon:7,dis:7},"SAM"),
 DB1:player("Winter",21,{spd:9,agi:8,str:4, cov:8,tck:6,cat:6,rst:4, run:4,pas:8,kon:8,dis:6},"CB"),
 DB2:player("Mbeki",24,{spd:9,agi:9,str:4, cov:7,tck:5,cat:7,rst:3, run:5,pas:7,kon:6,dis:4},"CB"),
 DB3:player("Schulz",31,{spd:7,agi:6,str:7, cov:6,tck:8,cat:5,rst:8, run:9,pas:7,kon:7,dis:6},"SS"),
 DB4:player("Lang",33,{spd:8,agi:7,str:5, cov:8,tck:6,cat:8,rst:5, run:7,pas:10,kon:8,dis:9},"FS"),
 DB5:player("Roth",29,{spd:8,agi:8,str:4, cov:6,tck:5,cat:6,rst:4, run:4,pas:6,kon:6,dis:6},"CB"),
 DB6:player("Ivanov",26,{spd:8,agi:7,str:4, cov:5,tck:5,cat:5,rst:4, run:4,pas:5,kon:5,dis:5},"CB"),
 DB7:player("Frank",38,{spd:7,agi:6,str:6, cov:5,tck:7,cat:5,rst:7, run:6,pas:5,kon:6,dis:6},"SS")};

// ---------- Teams: Zu- und Abschläge je Positionsgruppe ----------
const TEAMS_O={
 falken:{name:"Falken (ausgeglichen)",mod:{}},
 rammer:{name:"Rammböcke (Lauf)",mod:{OL:{rbk:2,str:1,pbk:-1},RB:{str:2,agi:-1},FB:{rbk:2},TE:{rbk:2,rte:-1},QB:{acc:-2,arm:-1,pas:-2},WR:{spd:-1,cat:-1,rte:-1,rbk:2}}},
 sturm:{name:"Sturmvögel (Pass)",mod:{QB:{acc:2,arm:2,rel:1,pas:1},WR:{spd:1,cat:1,rte:1,rbk:-1},OL:{pbk:1,rbk:-2},RB:{cat:2,str:-2},TE:{rbk:-2,cat:1}}}};
const TEAMS_D={
 liga:{name:"Ausgeglichen",mod:{}},
 mauer:{name:"Die Mauer (gegen den Lauf)",mod:{DL:{rst:3,str:2,prs:-2},LB:{rst:3,tck:2,cov:-2},DB:{tck:2,rst:2,cov:-1,spd:-1}}},
 jaeger:{name:"Die Jäger (Pass Rush)",mod:{DL:{prs:2,spd:1,rst:-2,dis:-2},LB:{prs:2,spd:1,dis:-2},DB:{dis:-1}}},
 schatten:{name:"Die Schatten (Coverage)",mod:{DB:{cov:2,spd:1,cat:1,tck:-2},LB:{cov:2,rst:-2},DL:{str:-1,rst:-1}}}};

// ---------- Formationen: [Spieler, Reihen hinter der Line, Spalte] ----------
const OLINE=[["OL1",0,8],["OL2",0,9],["OL3",0,10],["OL4",0,11],["OL5",0,12]];
const FORM=[[ // Offense, sortiert nach Anzahl Receiver
 ["1 WR: I-Formation",[["QB",2,10],["RB",4,10],["FB",3,10],["TE1",0,13],["TE2",0,7],["WR1",0,1],...OLINE]],
 ["2 WR: Pro Set",[["QB",2,10],["RB",5,8],["FB",5,12],["TE1",0,13],["WR1",0,1],["WR2",0,19],...OLINE]],
 ["2 WR: Ace",[["QB",2,10],["RB",4.5,10],["TE1",0,13],["TE2",0,7],["WR1",0,1],["WR2",0,19],...OLINE]],
 ["3 WR: Shotgun",[["QB",5,10],["RB",5,12],["TE1",0,13],["WR1",0,1],["WR2",0,19],["WR3",1,4],...OLINE]],
 ["4 WR: Spread",[["QB",5,10],["RB",5,12],["WR1",0,1],["WR2",0,19],["WR3",1,4],["WR4",1,16],...OLINE]],
 ["5 WR: Empty",[["QB",5,10],["WR1",0,1],["WR2",0,19],["WR3",1,4],["WR4",1,16],["WR5",1,6],...OLINE]]
],[ // Defense
 ["Goal Line 5-3 (3 DB)",[["DL1",-1,7],["DL2",-1,8],["DL3",-1,10],["DL5",-1,12],["DL4",-1,13],["LB1",-3,8],["LB2",-3,10],["LB3",-3,12],["DB1",-2,1],["DB2",-2,19],["DB3",-6,10]]],
 ["Base 4-3 (4 DB)",[["DL1",-1,8],["DL2",-1,9],["DL3",-1,11],["DL4",-1,13],["LB1",-4,7],["LB2",-4,10],["LB3",-4,13],["DB1",-2,1],["DB2",-2,19],["DB3",-8,6],["DB4",-8,14]]],
 ["Aggressiv 4-3 (4 DB)",[["DL1",-1,8],["DL2",-1,9],["DL3",-1,11],["DL4",-1,13],["LB1",-1,7],["LB2",-1,10],["LB3",-1,12],["DB1",-1,1],["DB2",-1,19],["DB3",-2,4],["DB4",-7,10]]],
 ["Nickel 4-2 (5 DB)",[["DL1",-1,8],["DL2",-1,9],["DL3",-1,11],["DL4",-1,13],["LB1",-4,9],["LB2",-4,12],["DB1",-2,1],["DB2",-2,19],["DB3",-2,4],["DB4",-8,6],["DB5",-8,14]]],
 ["Dime 4-1 (6 DB)",[["DL1",-1,8],["DL2",-1,9],["DL3",-1,11],["DL4",-1,13],["LB1",-4,10],["DB1",-2,1],["DB2",-2,19],["DB3",-2,4],["DB4",-2,16],["DB5",-8,6],["DB6",-8,14]]],
 ["Prevent 3-1 (7 DB)",[["DL1",-1,8],["DL2",-1,10],["DL4",-1,12],["LB1",-6,10],["DB1",-6,1],["DB2",-6,19],["DB3",-6,4],["DB4",-6,16],["DB5",-10,6],["DB6",-12,9],["DB7",-10,14]]]
]];
// welche Defense der Computer meist gegen welche Offense-Formation stellt
const DEF_ANSWER=[0,1,1,3,4,5];

// ---------- Routen: Wegpunkte relativ zum Start, d zeigt nach außen ----------
const ROUTES={
 Go:d=>[[0,-22]], Slant:d=>[[0,-2],[-d*7,-9]], Out:d=>[[0,-5],[d*5,-5]], Curl:d=>[[0,-7],[0,-5.5]],
 Flat:d=>[[d*5,-3]], Cross:d=>[[0,-5],[-d*14,-6]], Post:d=>[[0,-8],[-d*5,-17]], Screen:d=>[[d*6,-.5]],
 Dig:d=>[[0,-5],[-d*7,-5]], Hitch:d=>[[0,-3],[0,-2.5]], Swing:d=>[[d*4,-3],[d*5,-7]],
 Comeback:d=>[[0,-7],[d*1.5,-5]], Corner:d=>[[0,-5],[d*4,-9]], Block:null};

// ---------- Playbook ----------
// form = Index in FORM[0]; first = frühester Zeitpunkt für die Passfrage
// gaps = wählbare Laufrichtungen [Name, Spalte]; pull = wer bei dieser Richtung wohin pullt
const PLAYS=[
 {id:"zone",name:"Inside Zone",cat:"Lauf",type:"run",form:2,tip:"Du wählst vor dem Snap die Lücke in der Mitte. Für kurze Distanz.",gaps:[["Links innen",9],["Mitte",10.5],["Rechts innen",12]]},
 {id:"power",name:"Power",cat:"Lauf",type:"run",form:0,tip:"Ein Guard pullt zur gewählten Seite, der Fullback führt an.",gaps:[["Power links",10.3],["Power rechts",10.7]],start:1,
  pull:x=>x>10.5?{OL2:x,FB:x+.5}:{OL4:x,FB:x-.5}},
 {id:"toss",name:"Toss Sweep",cat:"Lauf",type:"toss",form:1,tip:"Schnell nach außen. Der Toss kann misslingen.",gaps:[["Toss links",3.5],["Toss rechts",17.5]]},
 {id:"slant",name:"Slant und Flat",cat:"Kurzer Pass",type:"pass",form:3,first:9,tip:"Schneller Wurf gegen den Blitz.",routes:{WR1:"Slant",WR2:"Slant",WR3:"Flat",TE1:"Flat"}},
 {id:"stick",name:"Quick Game",cat:"Kurzer Pass",type:"pass",form:5,first:8,tip:"Fünf Receiver, kurze Wege. Schnell werfen.",routes:{WR1:"Slant",WR2:"Slant",WR3:"Hitch",WR4:"Hitch",WR5:"Flat"}},
 {id:"mesh",name:"Mesh",cat:"Kurzer Pass",type:"pass",form:4,first:13,tip:"Zwei Receiver kreuzen. Gut gegen Manndeckung.",routes:{WR1:"Curl",WR2:"Curl",WR3:"Cross",WR4:"Cross",RB:"Swing"}},
 {id:"screen",name:"Screen",cat:"Kurzer Pass",type:"pass",form:3,first:9,screen:true,tip:"Die Line lässt die Rusher durch und blockt für den RB.",routes:{WR1:"Go",WR2:"Go",WR3:"Go",RB:"Screen"}},
 {id:"dig",name:"Dig und Post",cat:"Mittlerer Pass",type:"pass",form:1,first:13,tip:"Dig nach innen, Post dahinter. Viel Schutz für den QB.",routes:{WR1:"Dig",WR2:"Post",TE1:"Flat"}},
 {id:"comeback",name:"Comeback",cat:"Mittlerer Pass",type:"pass",form:3,first:13,tip:"Außen umdrehen. Gut gegen Cover 3 und 4.",routes:{WR1:"Comeback",WR2:"Comeback",WR3:"Dig",TE1:"Flat"}},
 {id:"smash",name:"Smash",cat:"Mittlerer Pass",type:"pass",form:5,first:13,tip:"Curl außen, Corner dahinter. Gut gegen Cover 2.",routes:{WR1:"Curl",WR2:"Curl",WR3:"Corner",WR4:"Corner",WR5:"Dig"}},
 {id:"boot",name:"Play Action Corner",cat:"Mittlerer Pass",type:"pass",form:0,first:14,fake:true,tip:"Aus der schweren Formation antäuschen und werfen.",routes:{WR1:"Corner",TE1:"Dig",TE2:"Flat",RB:"Fake"}},
 {id:"verts",name:"Four Verticals",cat:"Tiefer Pass",type:"pass",form:4,first:14,tip:"Alle tief. Gut gegen Cover 3, braucht Zeit.",routes:{WR1:"Go",WR2:"Go",WR3:"Go",WR4:"Go"}},
 {id:"pa",name:"Play Action",cat:"Tiefer Pass",type:"pass",form:2,first:12,fake:true,tip:"Lauf antäuschen. Wirkt besser nach echten Läufen.",routes:{WR1:"Go",WR2:"Dig",TE1:"Out",RB:"Fake"}}];

// ---------- Deckungen ----------
const CALLS={c2:"Cover 2",c3:"Cover 3",c4:"Cover 4",man:"Mann",blitz:"Blitz"};
// Bluffs: die Defense zeigt etwas anderes, als sie spielt
const BLUFFS={show:"Show Blitz",hidden:"Getarnter Blitz",shell:"Getarnte Deckung"};
const CALL_POOL={long:["c4","c4","c3","c3","c2","man","blitz"],short:["man","man","blitz","c2","c2","c3","c4"]};
// Zonen: [Spalte, Kästchen hinter der Line, tief]
const ZONES={
 c2:[[5,10,1],[16,10,1],[2,2.5],[6.5,4],[10.5,5],[14.5,4],[19,2.5]],
 c3:[[3.5,11,1],[10.5,12,1],[17.5,11,1],[3,4],[8,4.5],[13,4.5],[18,4]],
 c4:[[2.5,10,1],[8,10,1],[13,10,1],[18.5,10,1],[5,4],[10.5,4],[16,4]]};
// welche Deckung der QB beim Verlesen für die echte hält
const MISREAD={c2:"c4",c4:"c2",c3:"man",man:"c3",blitz:"man"};
const MOVES={speed:"Speed Rush",bull:"Bull Rush",inside:"Inside Counter"};
