// KADER: die acht Teams der Liga als Tabellen, gleiches Format wie ein eigenes Team (js/teams.js).
// Nicht von Hand ändern: erzeugt von docs/welt/teams/werte/uebernahme.js aus den Profilen der Welt.
// Der Schlüssel ist der des Playbooks und des Trainers; in den Teamlisten heißt das Team "liga_" + Schlüssel.
const LIGAKADER={
 falken:`Team	Garde-Falken
Niveau Offense	0
Niveau Defense	0
Platz	Nr	Name	Spitzname	Rolle	Größe	Gewicht	Volk	Archetyp	Talent	Grad	Schnelligkeit	Agilität	Fußarbeit	Sprungkraft	Kraft	Ausdauer	Run Awareness	Pass Awareness	Konzentration	Disziplin	Run Blocking	Pass Blocking	Pass Rush	Run Stuffing	Tackling	Fangen	Route Running	Coverage	Genauigkeit kurz	Genauigkeit mittel	Genauigkeit tief	Wurfgeschwindigkeit	Wurftempo	Kickweite	Kickgenauigkeit	Puntweite	Puntplatzierung	Hangtime	Skills
QB	12	Brandt		QB	191	99	Mensch	Stratege	4	9	3	7	8	5	6	8	5	14	14	13									14	13	7	8	10						Pocket Presence 3, Quick Release 2, Clutch 1, Kapitän 2, Two-Minute 1
QB2	8	Habermann		QB	187	97	Mensch	Stratege	2	2	3	6	7	5	5	8	5	12	11	9									11	10	8	9	9						Pocket Presence 1, Quick Release 1
RB	19	Costa		RB	180	95	Mensch	Fänger	4	7	10	13	8	8	6	9	6	7	8	7	4	5				13	12												YAC Attack 3, Sichere Hände 2, Juke 1, Third Down 1
RB2	33	Moosbrunn		RB	180	81	Elf	Flitzer	3	3	12	12	10	7	5	7	10	5	7	7	5	4				7	7												Spin Move 2, Juke 1
RB3	26	Paradeis		RB	178	92	Mensch	Fänger	2	2	10	9	8	7	6	7	6	5	8	7	4	5				11	10												YAC Attack 1, Toe Tap 1
FB	41	Wolmut	Schilderhaus	FB	189	120	Ork	Vorblocker	3	4	6	4	6	7	12	8	11	6	8	7	12	10				3	3												Pull Lead 1, Pancake 1, Drive Block 2
TE1	87	Lindner		TE	198	106	Elf	Allrounder	4	7	7	7	8	8	9	7	10	8	8	8	12	9				12	8												Stiff Arm 1, Catch in Traffic 2, Drive Block 2, Sichere Hände 1, Second Level 1
TE2	89	Stollbrand	Marschall	TE	159	113	Zwerg	Blocker	3	4	4	6	8	8	12	9	10	8	8	9	12	10				7	5												Drive Block 2, Pancake 1, Punch 1
TE3	84	Quellhorst		TE	202	97	Elf	Fänger	3	3	8	7	8	8	7	7	8	9	9	8	6	6				11	11												Catch in Traffic 1, Toe Tap 1, Red Zone 1
WR1	88	von Dohlen		WR	191	99	Mensch	Luftkämpfer	4	4	9	7	8	11	11	9	5	8	9	7	6					11	8												High Point 2, Catch in Traffic 1, Red Zone 1
WR2	80	Kaya		WR	186	90	Mensch	Routenläufer	2	5	9	11	11	7	5	9	5	11	11	7	5					9	12												Toe Tap 1, Sichere Hände 2, Third Down 1, Catch in Traffic 1
WR3	16	Buchhorst		WR	191	81	Elf	Routenläufer	2	4	9	11	11	8	3	8	5	8	11	8	5					9	12												Toe Tap 2, Third Down 1, YAC Attack 1
WR4	11	Ferreira	Federbusch	WR	184	85	Mensch	Sprinter	3	4	12	11	8	9	3	11	5	8	8	7	5					11	8												YAC Attack 2, Diving Catch 1, Return Ace 1
WR5	14	Sattler		WR	183	87	Mensch	Sprinter	4	3	13	9	8	9	4	10	5	8	8	8	4					10	7												YAC Attack 1, Return Ace 1, Spin Move 1
WR6	82	Espenloh		WR	188	82	Elf	Routenläufer	3	3	9	12	12	7	3	8	5	9	10	8	5					9	12												Toe Tap 2, Third Down 1
WR7	85	Stufinger		WR	149	85	Zwerg	Routenläufer	2	2	8	11	11	6	5	10	5	8	9	7	5					9	12												Toe Tap 1, Eisenlunge 1
OL1	70	Haas		LT	196	137	Mensch	Beschützer	3	5	4	8	11	5	10	10	10	10	8	8	7	12																	Mirror 1, Eisenlunge 2, Anchor 2
OL2	61	Semmok		LG	200	150	Ork	Techniker	3	5	5	4	7	4	10	8	12	12	11	7	11	12																	Punch 2, Second Level 2, Pull Lead 1
OL3	53	Feilner		C	160	133	Zwerg	Techniker	3	5	3	5	7	3	10	10	11	12	12	8	11	11																	Punch 2, Anchor 1, Clutch 1, Get Low 1
OL4	64	Lohmann		RG	193	142	Mensch	Techniker	2	4	5	5	7	4	9	8	11	11	10	8	11	11																	Punch 2, Pull Lead 1, Mirror 1
OL5	75	Dorrek	Pfahl	RT	200	146	Ork	Beschützer	2	4	4	4	11	4	11	8	10	11	8	7	8	11																	Mirror 1, Anchor 2, Punch 1
OL6	72	Tulgar	Hofmauer	OT	196	161	Ork	Räumer	2	3	4	4	5	4	12	8	11	8	8	7	11	7																	Drive Block 2, Pancake 1
OL7	67	Gurtner		C	194	141	Mensch	Techniker	2	2	4	5	7	4	9	8	11	10	9	8	10	10																	Punch 1, Second Level 1
DL1	91	Falk		DE	191	117	Mensch	Edge Rusher	4	7	11	12	11	7	7	7	7	6	7	7			14	5	7			1											Swim 2, Spin 1, Third Down 2, Eisenlunge 1, Club 1
DL2	76	Spundinger		DT	151	139	Zwerg	Bollwerk	2	4	3	4	6	5	12	8	9	6	7	6			4	11	9			1											Shed 2, Get Low 1, Goal Line Stand 1
DL3	92	Ruschka		DT	197	141	Ork	Durchbrecher	2	4	6	6	6	7	11	7	8	7	7	5			11	6	10			1											Club 2, Rip 1, Deflection 1
DL4	96	Trautwein		DE	196	117	Mensch	Edge Rusher	2	4	10	11	10	6	7	8	7	7	7	6			10	5	7			1											Swim 2, Spin 1, Eisenlunge 1
DL5	98	Rumosch	Böller	DT	196	157	Ork	Bollwerk	2	3	4	3	7	6	12	7	9	6	7	5			5	9	8			1											Shed 2, Get Low 1
DL6	94	Reitmeier		DE	193	118	Mensch	Edge Rusher	2	2	9	9	8	6	7	8	7	6	7	6			10	5	7			1											Swim 1, Eisenlunge 1
LB1	55	Feldmann		WILL	190	103	Mensch	Abdecker	2	4	8	10	7	7	6	9	7	10	7	7			7	5	10	6		11											Swat 2, Third Down 1, Ballhawk 1
LB2	52	Arslan		MIKE	192	109	Mensch	Allrounder	4	8	10	8	7	7	8	10	12	11	7	7			6	8	11	6		8											Wrap Up 2, Swat 1, Third Down 1, Kapitän 3, Diving Tackle 1
LB3	57	Bortusch		SAM	194	124	Ork	Aufräumer	2	4	7	5	8	7	11	9	10	7	7	6			6	11	11	5		4											Wrap Up 2, Shed 1, Goal Line Stand 1
LB4	59	Zwingner	Knopfloch	LB	149	107	Zwerg	Aufräumer	2	4	6	6	8	6	11	10	11	7	7	7			6	11	11	5		4											Wrap Up 2, Knock Loose 2
LB5	54	Plessow		LB	187	108	Mensch	Abdecker	3	3	8	9	7	8	6	9	7	10	7	7			6	5	8	6		10											Swat 2, Third Down 1
DB1	23	Farnhain		CB	185	81	Elf	Manndecker	3	5	11	12	12	9	4	8	5	7	8	6				4	5	4		12											Lockdown 2, Swat 2, Third Down 1
DB2	25	Knesebeck		CB	182	87	Mensch	Allrounder	2	4	10	10	9	9	5	9	5	8	7	7				5	7	6		8											Swat 2, Diving Tackle 1, Wrap Up 1
DB3	31	Essner		SS	144	92	Zwerg	Box-Safety	3	4	7	7	8	8	11	10	8	7	7	7				9	12	4		5											Hit Stick 2, Wrap Up 2
DB4	35	Weiss		FS	181	91	Mensch	Allrounder	4	7	8	8	8	10	7	9	8	11	7	11				6	10	6		9											Wrap Up 2, Swat 2, Diving Tackle 2, Third Down 1
DB5	27	Haselau		Nickel	189	77	Elf	Manndecker	4	4	11	13	11	9	4	8	5	7	8	7				4	5	5		10											Lockdown 2, Swat 1, Gunner 1
DB6	22	Tannwiek		CB	184	82	Elf	Manndecker	3	3	11	12	11	9	4	8	5	7	8	6				4	5	4		11											Lockdown 2, Gunner 1
DB7	38	Laternser		S	185	89	Mensch	Libero	2	2	9	8	9	9	5	9	7	10	7	7				4	7	8		10											Ballhawk 1, Third Down 1
K	3	Reyes		K	186	88	Mensch	Präzision	3	5	5	5	6	6	5	8			12	11														6	12				Ice in the Veins 2, Clutch 2, Two-Minute 1
P	4	Frost		P	186	98	Mensch	Präzision	3	4	5	5	6	5	6	8	5	5	10	9	1	1				6										6	12	10	Coffin Corner 2, Stehaufmännchen 1, Clutch 1`,
 rammer:`Team	Rammböcke
Niveau Offense	0
Niveau Defense	0
Platz	Nr	Name	Spitzname	Rolle	Größe	Gewicht	Volk	Archetyp	Talent	Grad	Schnelligkeit	Agilität	Fußarbeit	Sprungkraft	Kraft	Ausdauer	Run Awareness	Pass Awareness	Konzentration	Disziplin	Run Blocking	Pass Blocking	Pass Rush	Run Stuffing	Tackling	Fangen	Route Running	Coverage	Genauigkeit kurz	Genauigkeit mittel	Genauigkeit tief	Wurfgeschwindigkeit	Wurftempo	Kickweite	Kickgenauigkeit	Puntweite	Puntplatzierung	Hangtime	Skills
QB	9	Zimmermann		QB	190	99	Mensch	Kanonenarm	3	5	5	4	7	6	8	8	5	9	10	8									9	12	12	12	11						Tight Spiral 2, Clutch 2, Pocket Presence 1
QB2	12	Kesselbrand		QB	153	91	Zwerg	Kanonenarm	1	1	4	4	7	4	7	9	5	9	10	8									9	9	10	12	9						Tight Spiral 1
RB	22	Okafor		RB	177	91	Mensch	Flitzer	5	9	13	15	13	8	7	8	12	5	7	8	6	4				7	6												Spin Move 3, Juke 2, Sichere Hände 2, Stehaufmännchen 1, Clutch 1
RB2	33	Brugga	Walze	RB	184	112	Ork	Brecher	3	3	9	8	8	7	12	9	10	5	10	6	5	5				5	6												Stiff Arm 2, Truck 1
FB	44	Huber		FB	187	125	Ork	Vorblocker	4	8	6	4	7	6	14	8	14	7	8	8	14	12				3	3												Pull Lead 2, Drive Block 3, Pancake 2, Get Low 1
FB2	46	Dombrowski	Prellbock	FB	180	117	Mensch	Vorblocker	2	2	6	5	6	6	11	8	9	6	8	9	11	9				3	3												Pull Lead 1, Drive Block 1
TE1	82	Schmitz		TE	195	121	Mensch	Blocker	3	5	5	7	7	8	12	8	10	8	8	9	12	12				6	5												Drive Block 2, Punch 1, Pancake 1, Second Level 1
TE2	88	Lothammer	Zange	TE	159	113	Zwerg	Blocker	3	4	4	7	7	7	12	9	11	8	8	8	12	10				7	5												Drive Block 2, Get Low 1, Anchor 1
TE3	85	Eisenbart		TE	194	122	Mensch	Blocker	2	3	5	7	7	8	11	8	9	8	8	9	11	10				7	5												Drive Block 2, Pancake 1
TE4	80	Steiger		TE	197	118	Mensch	Blocker	2	2	5	6	7	8	11	8	9	8	8	8	11	9				7	5												Drive Block 1, Get Low 1
WR1	18	Hartung		WR	196	100	Mensch	Luftkämpfer	2	4	9	8	8	12	10	9	5	8	10	7	6					10	8												High Point 2, Catch in Traffic 1, Stehaufmännchen 1
WR2	81	Eschenloh		WR	188	84	Elf	Routenläufer	3	5	10	12	12	8	3	8	5	12	11	7	5					9	12												Toe Tap 2, Third Down 2, Sichere Hände 1
WR3	86	Oduya		WR	185	84	Mensch	Sprinter	3	4	12	11	8	9	4	12	5	9	8	8	5					11	7												YAC Attack 2, Eisenlunge 1, Diving Catch 1
WR4	13	Brotmann		WR	185	87	Mensch	Sprinter	2	4	12	11	8	9	4	11	5	9	8	7	5					9	7												YAC Attack 2, Return Ace 1, Spin Move 1
WR5	17	Birkholt		WR	186	78	Elf	Sprinter	3	3	12	12	9	9	3	10	5	8	9	7	5					10	7												YAC Attack 1, Return Ace 1, Spin Move 1
OL1	79	Kargun	Grobian	LT	201	159	Ork	Räumer	3	5	4	5	6	5	12	8	12	9	9	8	12	7																	Drive Block 2, Pancake 2, Get Low 1
OL2	66	Adeyemi		LG	194	151	Mensch	Räumer	3	6	5	5	6	5	12	8	12	9	9	8	12	7																	Drive Block 2, Pull Lead 3, Second Level 1
OL3	51	Kuppinger	Amboss	C	158	132	Zwerg	Techniker	3	5	4	5	8	3	10	10	12	12	11	8	11	11																	Punch 2, Get Low 2, Anchor 1
OL4	63	Rossi		RG	199	162	Ork	Räumer	5	9	5	4	6	5	15	9	15	8	8	8	15	7																	Drive Block 3, Anchor 3, Get Low 2, Pancake 1
OL5	74	Kowalke		RT	198	151	Mensch	Räumer	2	4	5	6	5	5	12	8	11	8	8	8	11	7																	Drive Block 1, Anchor 2, Pancake 1
OL6	70	Harruk	Hochofen	OT	199	162	Ork	Räumer	2	3	4	4	5	4	12	8	11	8	9	7	11	7																	Drive Block 2, Anchor 1
OL7	76	Kettenberg		OT	191	148	Mensch	Räumer	2	3	4	5	5	4	12	9	11	8	8	8	11	8																	Drive Block 2, Second Level 1
OL8	61	Stauchhammer	Nietnagel	C	158	141	Zwerg	Räumer	2	2	3	5	5	3	12	9	10	8	8	8	12	7																	Drive Block 1, Anchor 1
DL1	78	Glimmbrand		DE	154	107	Zwerg	Edge Rusher	3	5	9	11	10	5	9	8	7	6	7	6			11	5	8			1											Swim 2, Spin 1, Eisenlunge 1, Third Down 1
DL2	93	Tanaka		NT	194	158	Ork	Bollwerk	5	8	4	3	6	6	15	8	12	7	7	6			6	14	11			1											Shed 3, Get Low 2, Goal Line Stand 2, Rip 1
DL3	95	Bohrner		DT	154	124	Zwerg	Durchbrecher	3	4	5	8	6	5	12	7	8	6	7	6			10	6	9			1											Club 2, Rip 2
DL4	98	Grabowski		DE	194	148	Mensch	Bollwerk	3	4	5	4	6	6	12	7	10	6	7	6			5	10	9			1											Shed 2, Rip 1, Get Low 1
DL5	97	Orsk		DT	193	156	Ork	Bollwerk	2	3	4	3	6	6	12	7	9	6	7	6			5	10	9			1											Shed 1, Get Low 1, Goal Line Stand 1
DL6	90	Feuerstein		DE	188	117	Mensch	Edge Rusher	2	3	9	10	10	6	7	7	7	6	7	6			11	5	7			1											Swim 1, Spin 1, Stehaufmännchen 1
LB1	53	Schürholz		WILL	189	113	Mensch	Allrounder	2	4	8	8	7	6	8	9	9	9	7	7			6	8	9	5		6											Wrap Up 2, Eisenlunge 1, Stehaufmännchen 1
LB2	59	Torgul		MIKE	192	120	Ork	Aufräumer	3	5	7	5	7	7	12	9	12	7	8	6			6	11	12	6		4											Wrap Up 2, Shed 2, Goal Line Stand 1
LB3	58	Santos		SAM	185	114	Mensch	Aufräumer	4	8	7	5	8	7	14	9	12	7	7	7			6	12	14	5		4											Wrap Up 3, Hit Stick 3, Knock Loose 1, Shed 1
LB4	56	Klempner		LB	189	114	Mensch	Aufräumer	2	4	7	6	7	7	11	9	10	7	8	8			6	11	11	5		4											Wrap Up 1, Hit Stick 2, Knock Loose 1
LB5	52	Leuchtner		LB	154	104	Zwerg	Allrounder	3	3	7	7	7	7	9	10	9	7	7	7			6	9	9	5		6											Wrap Up 1, Third Down 1, Shed 1
DB1	20	Marchetti		CB	184	86	Mensch	Manndecker	3	5	11	12	11	9	6	9	5	7	7	7				5	5	4		12											Lockdown 2, Swat 2, Clutch 1
DB2	28	Pohl		CB	186	88	Mensch	Manndecker	2	4	10	11	11	9	6	9	5	8	7	6				4	5	4		10											Lockdown 2, Wrap Up 1, Swat 1
DB3	31	Schulz		SS	188	100	Mensch	Box-Safety	4	7	8	9	9	9	11	9	11	7	7	7				11	14	5		5											Hit Stick 3, Wrap Up 2, Knock Loose 1, Goal Line Stand 1
DB4	36	Erlenau		FS	189	82	Elf	Libero	3	4	9	9	9	9	4	8	7	10	8	7				4	7	8		10											Ballhawk 1, Third Down 1, Swat 1, Diving Tackle 1
DB5	39	Ziegner		Nickel	146	82	Zwerg	Allrounder	3	4	9	9	9	7	6	10	6	8	8	7				4	8	6		8											Swat 2, Wrap Up 1, Diving Tackle 1
DB6	24	Ulmenried	Feinstaub	CB	186	81	Elf	Manndecker	3	3	10	12	10	9	4	8	5	7	7	6				4	5	4		10											Lockdown 2, Swat 1
DB7	41	Rohrmoser		S	185	99	Mensch	Box-Safety	2	2	8	8	8	9	10	9	8	7	6	7				8	9	4		5											Hit Stick 1, Wrap Up 1
K	7	Bauer		K	184	84	Mensch	Kraft	3	4	5	5	6	5	7	8			10	8														12	5				Ice in the Veins 2, Clutch 1, Stehaufmännchen 1
P	5	Varga		P	189	97	Mensch	Kraft	3	5	5	6	6	5	7	8	5	5	8	8	1	1				6										12	5	11	Coffin Corner 2, Stehaufmännchen 1, Clutch 2`,
 sturm:`Team	Sturmvögel
Niveau Offense	0
Niveau Defense	0
Platz	Nr	Name	Spitzname	Rolle	Größe	Gewicht	Volk	Archetyp	Talent	Grad	Schnelligkeit	Agilität	Fußarbeit	Sprungkraft	Kraft	Ausdauer	Run Awareness	Pass Awareness	Konzentration	Disziplin	Run Blocking	Pass Blocking	Pass Rush	Run Stuffing	Tackling	Fangen	Route Running	Coverage	Genauigkeit kurz	Genauigkeit mittel	Genauigkeit tief	Wurfgeschwindigkeit	Wurftempo	Kickweite	Kickgenauigkeit	Puntweite	Puntplatzierung	Hangtime	Skills
QB	10	Falkenhayn		QB	190	101	Mensch	Kanonenarm	4	8	6	3	6	5	9	8	5	9	10	8									9	9	14	14	12						Tight Spiral 3, Pocket Presence 3, Comeback Kid 1, Kapitän 1
QB2	14	Weitling		QB	188	98	Mensch	Kanonenarm	2	2	5	4	7	5	5	8	5	9	10	8									9	8	10	11	9						Tight Spiral 1, Comeback Kid 1
RB	30	Birkenstieg		RB	187	89	Elf	Fänger	3	5	9	11	9	7	4	7	6	8	8	7	4	5				12	11												YAC Attack 2, Toe Tap 1, Juke 1, Spin Move 1
RB2	40	Lüttich		RB	183	107	Mensch	Brecher	2	3	8	9	8	7	11	9	9	5	11	7	5	5				5	5												Stiff Arm 2, Sichere Hände 1
FB	44	Bleiner	Sandsack	FB	147	110	Zwerg	Vorblocker	2	4	5	5	5	5	12	9	10	6	7	8	11	10				3	4												Pull Lead 1, Pancake 1, Drive Block 1, Get Low 1
TE1	83	Segebrecht		TE	193	109	Mensch	Fänger	2	4	8	6	7	8	7	8	7	9	9	8	5	5				11	9												Catch in Traffic 2, Sichere Hände 1, Toe Tap 1
TE2	88	Tauka		TE	199	128	Ork	Blocker	3	4	5	4	7	7	11	8	10	8	9	7	12	11				6	5												Drive Block 2, Pancake 1, Punch 1
WR1	11	Sommer		WR	186	78	Elf	Sprinter	4	8	14	14	9	9	3	11	5	7	8	7	5					13	7												YAC Attack 3, Diving Catch 2, High Point 2, Return Ace 1
WR2	85	Okeke		WR	189	84	Mensch	Sprinter	4	7	14	13	8	9	4	14	5	8	7	8	5					9	6												YAC Attack 3, Eisenlunge 2, Diving Catch 1, Third Down 1
WR3	13	Windholt		WR	188	79	Elf	Sprinter	2	4	12	11	9	9	3	10	5	8	8	7	5					11	7												YAC Attack 2, Juke 1, Diving Catch 1
WR4	84	Adebayo		WR	194	103	Mensch	Luftkämpfer	3	4	9	6	8	12	9	9	4	7	9	7	5					11	8												High Point 1, Sichere Hände 2, Catch in Traffic 1
WR5	80	Regenholt		WR	186	87	Elf	Routenläufer	3	3	8	11	11	7	3	8	5	9	9	7	5					9	12												Toe Tap 2, Third Down 1
WR6	15	Schwalbenau		WR	188	79	Elf	Sprinter	3	3	12	12	9	9	2	9	5	8	7	7	5					10	7												YAC Attack 2, Return Ace 1
WR7	17	Flaum	Pusteblume	WR	186	86	Mensch	Sprinter	3	2	12	9	8	9	3	9	5	8	8	6	5					10	6												YAC Attack 1, Diving Catch 1
WR8	82	Abendroth		WR	185	88	Mensch	Routenläufer	2	2	9	10	10	7	4	8	5	8	8	6	5					9	12												Toe Tap 1, Clutch 1
OL1	71	Bordosch		LT	202	146	Ork	Beschützer	2	4	4	6	11	4	10	8	10	10	8	6	7	11																	Mirror 2, Anchor 1, Punch 1
OL2	60	Schwindinger		LG	153	132	Zwerg	Techniker	2	4	2	4	6	3	10	9	11	11	10	8	10	11																	Punch 2, Anchor 1, Mirror 1
OL3	57	Nordmann		C	193	142	Mensch	Techniker	2	4	4	5	7	4	9	8	11	11	10	7	9	11																	Punch 2, Second Level 1, Mirror 1
OL4	65	Runka		RG	199	160	Ork	Räumer	2	4	4	4	4	3	12	7	11	8	9	7	11	7																	Drive Block 2, Anchor 1, Pancake 1
OL5	73	Espengrund		RT	197	125	Elf	Beschützer	2	4	4	8	11	4	9	7	8	10	9	8	7	11																	Mirror 2, Cut Block 1, Punch 1
OL6	75	Biegler		OT	197	139	Mensch	Beschützer	3	3	3	5	10	4	9	8	9	9	8	8	7	12																	Mirror 2, Stehaufmännchen 1
OL7	62	Ankrosch	Poller	OG	201	158	Ork	Räumer	2	2	4	4	4	4	12	7	10	8	8	7	11	6																	Drive Block 1, Anchor 1
DL1	90	Obi		DE	191	118	Mensch	Edge Rusher	4	8	11	12	12	6	7	9	7	5	7	7			12	5	7			1											Swim 3, Eisenlunge 2, Spin 2, Third Down 1
DL2	94	Dichtner		DT	156	109	Zwerg	Edge Rusher	3	4	8	11	9	5	8	9	6	6	6	6			10	5	6			1											Swim 1, Eisenlunge 2, Spin 1
DL3	97	Quast		DT	189	119	Mensch	Edge Rusher	3	4	9	10	9	6	7	7	7	6	8	6			10	5	7			1											Swim 2, Spin 1, Third Down 1
DL4	99	Hagelhorst		DE	191	104	Elf	Edge Rusher	3	5	10	12	11	6	6	6	6	6	6	6			11	5	7			1											Swim 2, Spin 2, Club 1
DL5	91	Windisch		DE	196	115	Mensch	Edge Rusher	3	3	10	9	9	5	7	7	6	6	7	6			9	5	6			1											Swim 2, Third Down 1
DL6	96	Füllner		DT	159	137	Zwerg	Bollwerk	2	2	3	4	6	5	12	8	7	6	6	5			5	9	7			1											Shed 1, Rip 1
LB1	51	Ankermann		WILL	186	116	Mensch	Aufräumer	3	4	6	5	6	6	11	9	8	6	8	7			6	10	11	5		4											Wrap Up 2, Hit Stick 1, Shed 1
LB2	54	Kurrok		MIKE	192	114	Ork	Abdecker	3	5	8	6	7	6	7	8	7	11	6	6			7	5	10	5		11											Swat 2, Third Down 2, Ballhawk 1
LB3	56	Drachenfeld		SAM	193	104	Mensch	Abdecker	3	4	7	9	7	7	5	8	6	9	7	7			6	5	10	5		12											Swat 2, Diving Tackle 1, Diving PD 1
LB4	50	Wendt		LB	192	110	Mensch	Allrounder	2	4	8	6	6	7	8	8	9	7	7	7			6	8	10	4		6											Wrap Up 1, Third Down 1, Swat 1, Diving Tackle 1
LB5	58	Zeigner	Windsack	LB	148	97	Zwerg	Abdecker	2	2	6	9	7	6	6	10	7	8	6	7			5	5	8	5		10											Swat 1, Third Down 1
DB1	21	Winter		CB	179	89	Mensch	Manndecker	4	8	12	14	12	8	5	9	5	7	8	6				4	5	4		14											Lockdown 3, Eisenlunge 2, Swat 2, Third Down 1
DB2	27	Diop		CB	185	87	Mensch	Manndecker	4	7	12	14	12	9	5	9	5	6	7	5				4	6	4		11											Lockdown 2, Swat 2, Diving PD 1, Clutch 2
DB3	32	Kranichsmoor		SS	188	82	Elf	Libero	3	5	9	9	9	9	4	8	7	11	7	7				5	7	9		12											Ballhawk 1, Swat 2, Diving Tackle 1, Diving PD 1
DB4	37	Himmelreich		FS	185	89	Mensch	Libero	3	5	10	8	8	9	5	9	8	11	7	7				4	7	8		10											Ballhawk 2, Third Down 2, Swat 1
DB5	26	Summinger	Mücke	Nickel	146	82	Zwerg	Manndecker	3	4	10	12	10	8	5	10	5	6	7	5				4	5	4		10											Lockdown 1, Swat 2, Stehaufmännchen 1
DB6	24	Spatz		CB	180	89	Mensch	Manndecker	3	3	10	11	10	9	5	9	4	7	7	6				4	4	4		9											Lockdown 2, Return Ace 1
DB7	34	Scharff		S	183	90	Mensch	Libero	2	3	9	8	7	8	5	9	7	9	6	7				4	8	8		10											Ballhawk 1, Swat 1, Third Down 1
DB8	20	Seglerhorst		CB	184	81	Elf	Manndecker	3	2	9	11	10	8	4	8	5	7	7	6				4	5	4		9											Lockdown 1, Eisenlunge 1
K	9	Ito		K	183	84	Mensch	Präzision	5	9	5	5	6	5	6	9			15	13														6	15				Ice in the Veins 3, Clutch 3, Third Down 3
P	8	Lehmann		P	189	98	Mensch	Präzision	4	6	6	5	6	5	4	8	5	6	9	9	1	1				6										5	13	12	Coffin Corner 3, Clutch 2, Third Down 1`,
 mauer:`Team	Die Mauer
Niveau Offense	0
Niveau Defense	0
Platz	Nr	Name	Spitzname	Rolle	Größe	Gewicht	Volk	Archetyp	Talent	Grad	Schnelligkeit	Agilität	Fußarbeit	Sprungkraft	Kraft	Ausdauer	Run Awareness	Pass Awareness	Konzentration	Disziplin	Run Blocking	Pass Blocking	Pass Rush	Run Stuffing	Tackling	Fangen	Route Running	Coverage	Genauigkeit kurz	Genauigkeit mittel	Genauigkeit tief	Wurfgeschwindigkeit	Wurftempo	Kickweite	Kickgenauigkeit	Puntweite	Puntplatzierung	Hangtime	Skills
QB	14	Sperling		QB	189	97	Mensch	Stratege	5	9	4	7	7	5	6	8	6	15	15	11									15	15	7	8	10						Pocket Presence 2, Clutch 2, Quick Release 1, Kapitän 1, Two-Minute 1, Third Down 1, Sichere Hände 1
QB2	10	Freigang		QB	189	98	Mensch	Stratege	2	1	3	6	7	6	6	8	5	12	11	8									12	10	7	8	10						Pocket Presence 1
RB	34	Tarrok		RB	186	116	Ork	Brecher	3	5	7	9	9	7	12	11	12	6	12	7	6	6				6	7												Stiff Arm 2, Truck 2, Sichere Hände 1
RB2	25	Ahornried	Kassiber	RB	181	84	Elf	Flitzer	3	3	12	12	11	7	5	7	10	6	7	8	5	5				7	7												Spin Move 2, Juke 1
FB	45	Riegner		FB	151	110	Zwerg	Vorblocker	2	4	6	6	6	6	12	10	11	6	8	8	12	11				4	3												Pull Lead 2, Pancake 1, Get Low 1
TE1	84	Moreau		TE	194	115	Mensch	Allrounder	4	7	7	7	7	10	9	8	11	8	8	9	13	10				13	7												Stiff Arm 1, Pancake 2, Drive Block 2, Punch 1, Second Level 1
TE2	82	Gittner		TE	158	111	Zwerg	Blocker	2	3	5	6	8	8	12	9	11	9	9	9	11	11				8	6												Drive Block 2, Pancake 1
TE3	88	Wulda		TE	199	125	Ork	Allrounder	2	2	7	5	7	8	10	9	10	9	8	7	8	8				10	9												Stiff Arm 1, Sichere Hände 1
WR1	15	Rehwinkel		WR	187	77	Elf	Sprinter	4	6	14	14	9	10	3	8	6	8	8	8	6					13	8												YAC Attack 3, Return Ace 1, Juke 1, Spin Move 1
WR2	17	Novotny		WR	194	100	Mensch	Luftkämpfer	4	6	9	7	8	12	10	9	6	8	12	8	5					14	10												High Point 1, Sichere Hände 2, Third Down 2, Toe Tap 1
WR3	89	Wurrok		WR	197	108	Ork	Luftkämpfer	4	5	10	7	8	12	12	9	7	9	11	6	6					13	9												High Point 2, Catch in Traffic 1, Stehaufmännchen 1, Third Down 1
WR4	12	Larsen	Hofgang	WR	187	91	Mensch	Routenläufer	2	4	9	11	11	7	4	9	6	11	11	8	6					10	12												Toe Tap 1, Eisenlunge 1, Third Down 1, YAC Attack 1
WR5	81	Leiterer		WR	194	102	Mensch	Luftkämpfer	2	2	9	7	9	11	9	10	6	8	9	8	6					11	8												High Point 1, Catch in Traffic 1
OL1	67	Hurgan	Brecheisen	LT	196	160	Ork	Räumer	3	5	6	4	6	5	12	8	12	10	9	8	12	8																	Drive Block 2, Anchor 2, Pancake 1
OL2	68	Mendy		LG	192	149	Mensch	Räumer	3	5	5	5	6	5	12	10	12	10	9	8	12	8																	Drive Block 2, Eisenlunge 2, Pancake 1
OL3	50	Stahlinger		C	158	136	Zwerg	Techniker	3	5	4	5	7	4	11	10	12	12	12	9	12	11																	Punch 2, Anchor 2, Get Low 1
OL4	62	Kettler		RG	194	142	Mensch	Techniker	2	4	5	6	8	5	10	8	11	11	10	9	11	11																	Punch 2, Pull Lead 1, Second Level 1
OL5	77	Weber		RT	195	137	Mensch	Beschützer	5	9	4	9	13	5	12	10	10	11	8	9	7	15																	Mirror 3, Anchor 3, Punch 2, Kapitän 1
OL6	72	Demir	Zement	OT	193	152	Mensch	Räumer	2	3	5	5	6	5	12	8	11	8	9	9	12	8																	Drive Block 1, Anchor 1, Stehaufmännchen 1
OL7	64	Tosruk		OG	199	156	Ork	Räumer	2	3	4	4	6	6	12	9	11	9	9	7	12	8																	Drive Block 1, Anchor 1, Get Low 1
DL1	92	Schramm		DE	192	154	Mensch	Bollwerk	3	4	5	5	7	7	12	7	9	6	7	7			5	11	12			1											Shed 2, Wrap Up 2
DL2	90	Klamm		NT	158	138	Zwerg	Bollwerk	5	9	2	5	7	5	15	9	12	7	10	7			6	15	11			1											Shed 3, Get Low 2, Goal Line Stand 2, Wrap Up 2
DL3	96	Wendrok		DT	195	159	Ork	Bollwerk	3	5	5	4	6	6	12	8	12	7	7	6			6	12	9			1											Shed 2, Goal Line Stand 1, Get Low 1, Rip 1
DL4	79	Magra		DE	199	160	Ork	Bollwerk	3	5	4	3	7	7	12	8	12	7	7	6			5	12	10			1											Shed 2, Club 2, Rip 1
DL5	93	Gurrosch		DT	197	163	Ork	Bollwerk	2	3	5	3	6	7	12	7	11	7	7	6			6	11	9			1											Shed 2, Get Low 1
DL6	97	Petersen	Fessel	DE	189	152	Mensch	Bollwerk	2	3	4	4	6	7	12	8	8	7	8	6			5	11	9			1											Shed 2, Rip 1
DL7	98	Klopfinger		DT	154	138	Zwerg	Bollwerk	2	2	4	4	6	6	12	9	8	7	7	6			6	10	9			1											Shed 1, Get Low 1
DL8	94	Rüttgers		DE	193	130	Mensch	Durchbrecher	2	2	6	9	6	7	11	6	8	7	7	7			10	6	8			1											Club 1, Stehaufmännchen 1
LB1	55	Habicht		WILL	192	110	Mensch	Allrounder	3	5	9	7	7	7	8	10	8	9	7	8			6	9	11	6		8											Wrap Up 2, Knock Loose 2, Diving Tackle 1
LB2	54	Keller		MIKE	190	118	Mensch	Aufräumer	5	9	8	6	8	8	13	10	15	8	7	8			7	11	15	7		4											Wrap Up 3, Shed 2, Kapitän 2, Goal Line Stand 1, Diving Tackle 1
LB3	59	Eichenstill		SAM	191	107	Elf	Aufräumer	3	4	8	7	8	8	9	9	11	7	9	8			6	11	12	6		5											Wrap Up 2, Hit Stick 2
LB4	57	Zarra	Buße	LB	194	123	Ork	Aufräumer	3	4	7	5	7	7	12	10	11	8	7	7			6	12	12	5		4											Wrap Up 2, Diving Tackle 1, Shed 1
LB5	52	Wachter		LB	187	103	Mensch	Abdecker	2	3	9	10	7	7	7	9	8	10	7	8			6	6	8	6		10											Swat 2, Third Down 1
LB6	58	Schraubner	Pritsche	LB	153	107	Zwerg	Aufräumer	2	2	6	6	7	7	11	10	9	7	8	7			7	11	11	5		4											Wrap Up 1, Hit Stick 1
DB1	22	Schlüter		CB	182	82	Mensch	Balldieb	4	6	11	9	9	11	5	10	6	14	8	5				4	5	14		6											Ballhawk 3, Knock Loose 1, Swat 1, Sichere Hände 1
DB2	29	Amselgrund		CB	184	80	Elf	Manndecker	4	6	12	13	12	9	4	8	5	9	7	7				4	6	5		14											Lockdown 3, Swat 2, Third Down 1
DB3	38	Frank		SS	183	100	Mensch	Box-Safety	4	8	8	9	9	9	11	10	11	7	8	7				14	14	5		5											Hit Stick 3, Wrap Up 3, Knock Loose 1, Goal Line Stand 1
DB4	41	Pater Anselm		FS	183	94	Mensch	Libero	4	6	9	9	9	9	4	10	8	13	9	7				4	8	10		13											Ballhawk 1, Third Down 2, Swat 2, Diving Tackle 1
DB5	43	Kolbinger		Nickel	144	84	Zwerg	Allrounder	4	6	11	11	9	9	6	11	5	9	9	7				5	7	6		11											Swat 3, Knock Loose 1, Return Ace 1, Third Down 1
DB6	24	Kiefernau		CB	189	79	Elf	Manndecker	3	3	11	12	11	8	5	9	6	7	8	7				5	5	5		11											Lockdown 2, Swat 1
DB7	36	Rogmar	Kaltwasser	S	191	104	Ork	Box-Safety	2	2	8	8	8	9	10	9	10	7	8	7				9	10	4		6											Hit Stick 1, Wrap Up 1
K	2	Jurrok		K	186	91	Ork	Kraft	4	4	6	4	7	6	8	9			10	7														14	6				Ice in the Veins 2, Clutch 1, Stehaufmännchen 1
P	1	Luft		P	190	95	Mensch	Kraft	3	4	5	5	6	7	8	8	6	6	8	9	1	2				6										12	6	10	Coffin Corner 2, Clutch 1, Stehaufmännchen 1`,
 jaeger:`Team	Jäger
Niveau Offense	0
Niveau Defense	0
Platz	Nr	Name	Spitzname	Rolle	Größe	Gewicht	Volk	Archetyp	Talent	Grad	Schnelligkeit	Agilität	Fußarbeit	Sprungkraft	Kraft	Ausdauer	Run Awareness	Pass Awareness	Konzentration	Disziplin	Run Blocking	Pass Blocking	Pass Rush	Run Stuffing	Tackling	Fangen	Route Running	Coverage	Genauigkeit kurz	Genauigkeit mittel	Genauigkeit tief	Wurfgeschwindigkeit	Wurftempo	Kickweite	Kickgenauigkeit	Puntweite	Puntplatzierung	Hangtime	Skills
QB	6	Pfennig		QB	151	91	Zwerg	Läufer	5	9	10	13	10	4	6	9	6	9	10	8									15	14	6	10	13						On the Run 3, Spin Move 2, Juke 2, Sichere Hände 1, Comeback Kid 1
QB2	8	Pfandinger		QB	150	92	Zwerg	Stratege	2	2	2	7	8	4	6	9	5	12	11	9									11	11	7	9	9						Pocket Presence 1, Third Down 1
RB	28	Diaz		RB	180	93	Mensch	Flitzer	4	8	14	14	11	8	7	11	13	5	7	8	6	4				8	7												Spin Move 3, Eisenlunge 1, Juke 2, YAC Attack 1, Return Ace 1
RB2	24	Auenwinkel	Kuckuck	RB	182	83	Elf	Flitzer	3	4	12	12	12	7	6	8	10	5	8	8	6	4				7	6												Spin Move 2, Juke 2
RB3	32	Jattok		RB	184	96	Ork	Flitzer	2	2	12	11	9	8	8	9	10	6	7	6	6	4				7	6												Spin Move 1, Juke 1
FB	45	Türmer		FB	186	115	Mensch	Vorblocker	2	4	7	6	6	6	12	8	11	6	9	9	11	11				4	4												Pull Lead 1, Drive Block 2, Pancake 1
TE1	82	Ettosch		TE	198	121	Ork	Allrounder	3	5	7	5	8	9	10	8	11	8	8	8	9	9				12	8												Stiff Arm 1, Toe Tap 1, Sichere Hände 1, Catch in Traffic 1, Red Zone 1
TE2	87	Ebenhain		TE	196	104	Elf	Allrounder	3	4	7	8	8	9	8	7	10	8	8	8	11	8				11	8												Stiff Arm 1, Punch 2, Pancake 1
WR1	17	Lorenz		WR	185	90	Mensch	Routenläufer	5	9	9	15	14	8	5	10	6	11	13	8	6					9	15												Toe Tap 1, Juke 3, YAC Attack 2, Third Down 1, Spin Move 1, Sichere Hände 1
WR2	19	Jaschke		WR	185	85	Mensch	Sprinter	4	6	14	14	8	9	4	13	5	9	9	7	6					10	8												YAC Attack 3, Juke 2, Third Down 1
WR3	81	Schilling		WR	186	92	Mensch	Routenläufer	4	6	9	13	12	8	5	9	5	10	12	7	7					10	14												Toe Tap 2, Sichere Hände 2, Third Down 1, Catch in Traffic 1
WR4	13	Hasse	Hasenfuß	WR	185	87	Mensch	Sprinter	3	4	12	12	9	9	4	12	6	9	8	7	6					12	8												YAC Attack 2, Comeback Kid 1, Spin Move 1
WR5	85	Borgmann		WR	184	93	Mensch	Routenläufer	2	2	9	11	11	8	5	9	5	10	9	8	5					9	12												Toe Tap 1, Juke 1
OL1	76	Ruggosch		LT	199	159	Ork	Räumer	4	4	4	5	5	4	14	9	12	8	9	7	13	7																	Drive Block 2, Anchor 2
OL2	64	Beschlagner		LG	158	135	Zwerg	Techniker	4	4	3	5	8	3	11	10	12	11	11	9	12	10																	Punch 1, Anchor 2, Get Low 1
OL3	53	Altenberg		C	192	142	Mensch	Techniker	4	4	4	5	7	4	10	9	13	11	10	9	10	11																	Punch 2, Pull Lead 1, Second Level 1
OL4	69	Pieper		RG	191	145	Mensch	Techniker	4	4	5	5	7	4	9	8	12	12	10	8	12	11																	Punch 1, Pull Lead 2, Second Level 1
OL5	78	Grendula		RT	197	162	Ork	Räumer	4	4	5	4	6	5	13	9	12	8	8	8	14	8																	Drive Block 2, Pancake 1, Second Level 1
OL6	72	Brannusch		OT	199	159	Ork	Räumer	2	3	5	4	6	5	12	9	11	9	8	7	11	8																	Drive Block 2, Anchor 1
OL7	62	Zargner	Kommode	OG	152	141	Zwerg	Räumer	2	2	4	6	5	3	12	10	11	9	9	9	11	7																	Drive Block 1, Get Low 1
DL1	99	Diallo		DE	196	126	Ork	Edge Rusher	5	9	11	13	14	7	10	7	9	7	8	5			15	6	8			1											Swim 3, Spin 3, Club 1, Third Down 1, Rip 1
DL2	97	Stein		DT	190	131	Mensch	Durchbrecher	4	7	6	11	7	6	14	6	8	6	7	6			14	7	11			1											Club 3, Rip 2, Swim 1, Spin 1
DL3	91	Hortok		DT	198	138	Ork	Durchbrecher	4	4	6	8	7	6	14	6	8	6	7	6			10	6	10			1											Club 1, Rip 1, Wrap Up 1, Deflection 1
DL4	93	Wieselgrund		DE	192	106	Elf	Edge Rusher	4	4	11	12	10	7	6	6	7	6	7	6			11	5	7			1											Swim 2, Spin 1, Third Down 1
DL5	90	Wildenloh		DE	198	108	Elf	Edge Rusher	3	3	10	11	9	6	6	6	8	7	8	6			12	5	8			1											Swim 1, Spin 1, Third Down 1
DL6	95	Grollmar		DT	197	159	Ork	Bollwerk	2	3	5	4	6	7	12	7	9	6	8	6			5	10	9			1											Shed 1, Rip 1, Get Low 1
DL7	96	Treiber		DE	194	119	Mensch	Edge Rusher	2	2	9	10	9	6	7	7	7	7	8	7			10	5	8			1											Swim 1, Spin 1
LB1	52	Mahnke		WILL	190	112	Mensch	Blitzer	2	4	11	9	8	7	11	9	7	6	7	6			11	8	9	5		5											Rip 1, Eisenlunge 2, Club 1
LB2	57	Prägner		MIKE	149	106	Zwerg	Aufräumer	4	4	6	6	7	7	12	10	10	7	8	7			7	11	14	6		4											Wrap Up 2, Shed 1, Diving Tackle 1
LB3	56	Yilmaz		OLB	189	113	Mensch	Blitzer	5	9	12	12	8	8	14	10	7	6	8	6			15	7	8	6		5											Rip 3, Spin 3, Club 2, Third Down 1
LB4	50	Eilbrecht		OLB	188	110	Mensch	Blitzer	3	4	11	9	8	8	10	10	7	7	8	6			10	7	9	5		4											Rip 1, Spin 1, Club 1, Third Down 1
LB5	55	Vollmer		LB	191	115	Mensch	Aufräumer	2	3	7	6	8	8	11	9	10	7	7	7			6	11	11	5		5											Wrap Up 2, Hit Stick 1
LB6	54	Zinsinger		OLB	151	105	Zwerg	Blitzer	2	2	9	7	8	6	11	11	7	7	8	6			11	7	8	5		4											Rip 1, Eisenlunge 1
LB7	58	Tokmar		OLB	193	117	Ork	Blitzer	2	2	10	7	8	7	11	10	8	7	7	5			10	7	8	6		4											Rip 1, Club 1
DB1	23	Hirschfurt		CB	186	82	Elf	Manndecker	4	6	12	14	13	9	5	9	6	8	7	6				5	5	4		13											Lockdown 2, Swat 2, Third Down 1, Clutch 1
DB2	26	Ivanov		CB	182	90	Mensch	Allrounder	3	5	11	9	9	10	6	10	5	10	9	7				4	10	6		7											Swat 2, Wrap Up 2, Third Down 1
DB3	30	Greif		SS	181	100	Mensch	Box-Safety	3	4	9	8	9	9	12	9	9	7	7	7				10	10	5		5											Hit Stick 2, Wrap Up 1, Knock Loose 1
DB4	40	Stillenau		FS	188	85	Elf	Libero	4	6	11	9	9	9	4	8	8	13	7	8				5	8	10		12											Ballhawk 1, Third Down 2, Swat 1, Diving Tackle 1, Clutch 1
DB5	34	Münzner		Nickel	144	83	Zwerg	Allrounder	4	6	11	9	9	9	6	11	6	10	9	7				4	8	6		12											Swat 3, Diving Tackle 1, Third Down 1, Clutch 1
DB6	21	Goldammer		CB	181	88	Mensch	Manndecker	3	3	11	12	11	9	5	9	5	7	8	6				4	6	4		10											Lockdown 2, Gunner 1
DB7	36	Ubba	Rücklage	S	188	95	Ork	Libero	2	2	9	8	8	9	7	9	8	10	7	6				5	8	8		11											Ballhawk 1, Clutch 1
K	3	Gulden		K	185	90	Mensch	Kraft	3	4	6	6	6	6	8	9			8	9														12	6				Ice in the Veins 2, Stehaufmännchen 1, Eisenlunge 1
P	12	Hollmar		P	193	103	Ork	Präzision	3	4	5	5	7	5	7	9	7	6	10	7	1	1				6										6	12	11	Coffin Corner 2, Clutch 1, Third Down 1`,
 schatten:`Team	Die Schatten
Niveau Offense	0
Niveau Defense	0
Platz	Nr	Name	Spitzname	Rolle	Größe	Gewicht	Volk	Archetyp	Talent	Grad	Schnelligkeit	Agilität	Fußarbeit	Sprungkraft	Kraft	Ausdauer	Run Awareness	Pass Awareness	Konzentration	Disziplin	Run Blocking	Pass Blocking	Pass Rush	Run Stuffing	Tackling	Fangen	Route Running	Coverage	Genauigkeit kurz	Genauigkeit mittel	Genauigkeit tief	Wurfgeschwindigkeit	Wurftempo	Kickweite	Kickgenauigkeit	Puntweite	Puntplatzierung	Hangtime	Skills
QB	1	N. N.		QB	191	99	Mensch	Stratege	4	8	4	7	7	5	4	9	5	14	14	12									13	12	7	7	9						Pocket Presence 2, Quick Release 2, On the Run 1, Third Down 1, Clutch 1, Two-Minute 1
QB2	2	N. N., ein anderer		QB	187	100	Mensch	Stratege	3	2	3	5	7	5	5	7	4	12	11	8									11	10	7	8	9						Pocket Presence 1, Quick Release 1
RB	29	Niemandsruh		RB	182	85	Elf	Fänger	3	5	10	11	10	7	5	7	6	7	8	7	5	5				12	11												YAC Attack 1, Sichere Hände 1, Third Down 1, Juke 1, Toe Tap 1
RB2	32	Meier		RB	182	90	Mensch	Flitzer	3	3	12	12	9	7	6	8	9	5	8	7	5	4				7	6												Spin Move 2, Juke 1
FB	46	Wurmosch	Schrank	FB	189	123	Ork	Vorblocker	3	4	6	4	6	6	11	9	11	6	8	7	12	10				2	3												Pull Lead 1, Drive Block 2, Pancake 1
TE1	89	Brand		TE	196	118	Mensch	Allrounder	4	8	7	6	7	9	9	10	10	8	8	8	11	9				12	9												Stiff Arm 1, Sichere Hände 2, Toe Tap 2, Eisenlunge 2, Catch in Traffic 1
TE2	87	Wandosch		TE	195	130	Ork	Blocker	2	4	5	5	7	8	12	7	11	8	8	7	11	11				7	5												Drive Block 2, Pancake 1, Punch 1
TE3	84	Filzner		TE	157	107	Zwerg	Allrounder	3	3	6	6	7	7	10	9	8	9	9	8	8	7				9	7												Stiff Arm 1, Third Down 1, Toe Tap 1
WR1	18	Nowak		WR	194	99	Mensch	Luftkämpfer	4	8	9	7	7	12	12	9	5	8	11	7	8					12	9												High Point 3, Catch in Traffic 3, Einhand-Fang 1, Red Zone 1
WR2	86	Schleiergrund		WR	187	83	Elf	Routenläufer	3	5	9	12	12	7	3	8	5	11	10	7	4					9	12												Toe Tap 2, Third Down 2, Juke 1
WR3	13	Doppler		WR	187	86	Mensch	Sprinter	3	4	12	11	8	9	4	11	5	8	8	6	5					8	8												YAC Attack 2, Eisenlunge 2
WR4	83	Flunkert		WR	186	90	Mensch	Routenläufer	3	4	9	12	12	7	4	9	5	10	9	6	5					9	12												Toe Tap 2, Juke 2
WR5	88	Schattenried		WR	186	83	Elf	Routenläufer	3	3	9	11	11	7	3	7	5	9	8	7	5					10	12												Toe Tap 2, Catch in Traffic 1
WR6	11	Bühlenhain		WR	188	83	Elf	Routenläufer	2	2	9	10	11	7	3	8	5	8	9	7	5					8	12												Toe Tap 1, YAC Attack 1
OL1	71	Gardosch		LT	202	148	Ork	Beschützer	3	5	4	7	11	4	12	7	10	10	8	7	8	12																	Mirror 2, Anchor 2, Punch 1
OL2	65	Blendner		LG	156	133	Zwerg	Techniker	3	4	2	4	7	3	10	9	11	12	10	8	10	11																	Punch 2, Get Low 1, Second Level 1
OL3	60	Leisegang		C	194	143	Mensch	Techniker	3	5	4	4	7	5	9	8	11	11	11	10	10	10																	Punch 2, Second Level 2, Pull Lead 1
OL4	67	Mantey		RG	194	139	Mensch	Techniker	3	4	4	4	7	4	9	8	12	12	10	8	10	11																	Punch 1, Pull Lead 2, Second Level 1
OL5	75	Pollmar		RT	197	145	Ork	Beschützer	3	4	3	3	10	4	11	8	9	11	7	7	7	12																	Mirror 1, Anchor 2, Third Down 1
OL6	78	Kellermann		OT	194	137	Mensch	Beschützer	2	3	4	7	11	4	10	8	9	7	8	8	7	11																	Mirror 2, Anchor 1
OL7	62	Ruhmar		OG	196	153	Ork	Techniker	2	2	4	4	7	4	10	8	12	10	9	7	9	9																	Punch 1, Second Level 1
DL1	94	Grau		DE	196	117	Mensch	Edge Rusher	3	5	10	11	10	6	7	8	7	6	6	6			12	5	7			1											Swim 2, Spin 2, Third Down 1
DL2	92	Panzner		DT	153	139	Zwerg	Bollwerk	3	5	3	5	5	5	12	9	9	6	7	6			5	12	10			1											Shed 2, Get Low 2, Deflection 1
DL3	98	Merkosch	Wanze	DT	198	158	Ork	Bollwerk	3	4	4	3	5	6	12	7	11	5	7	4			5	11	8			1											Shed 2, Deflection 1, Wrap Up 1
DL4	95	Dämmerau		DE	194	107	Elf	Edge Rusher	3	4	10	11	10	6	6	6	7	6	8	6			10	5	6			1											Swim 2, Spin 1, Eisenlunge 1
DL5	90	Seidel	Abdruck	DE	190	121	Mensch	Edge Rusher	3	3	9	10	9	6	7	7	7	6	7	5			10	5	7			1											Swim 1, Spin 1, Club 1
DL6	97	Tongar	Koffer	DT	200	159	Ork	Bollwerk	2	2	4	3	6	6	12	7	8	6	7	5			5	10	7			1											Shed 1, Rip 1
LB1	58	Horchenau		WILL	193	101	Elf	Abdecker	3	5	8	10	9	7	4	8	7	11	7	7			5	5	10	6		10											Swat 2, Third Down 2, Ballhawk 1
LB2	50	Koch		MIKE	190	110	Mensch	Allrounder	4	8	8	7	6	7	8	11	8	10	7	7			6	8	10	5		11											Wrap Up 2, Eisenlunge 2, Swat 1, Third Down 1, Kapitän 1, Diving Tackle 1
LB3	53	Ackermann		SAM	188	105	Mensch	Abdecker	3	4	8	9	7	7	6	9	7	10	7	6			6	6	9	6		10											Swat 2, Diving Tackle 1, Third Down 1
LB4	55	Kreidler		LB	188	108	Mensch	Abdecker	2	4	8	8	7	6	6	9	7	10	6	6			6	5	9	6		10											Swat 2, Third Down 1, Diving PD 1
DB1	24	Mbeki		CB	184	86	Mensch	Manndecker	5	9	11	15	13	9	4	9	5	7	7	6				5	6	4		13											Lockdown 3, Swat 3, Diving PD 2, Return Ace 1
DB2	22	Efeugrund		CB	183	79	Elf	Manndecker	3	6	12	12	12	9	4	8	5	7	7	6				4	5	5		12											Lockdown 3, Swat 2, Third Down 1
DB3	36	Vesper		SS	184	96	Mensch	Allrounder	3	4	9	8	8	8	7	9	7	8	7	10				6	8	6		8											Wrap Up 1, Swat 1, Diving Tackle 1, Third Down 1
DB4	33	Lang		FS	190	83	Elf	Libero	5	9	11	9	9	9	4	7	8	15	7	7				4	7	11		14											Ballhawk 3, Third Down 2, Diving PD 1, Swat 2, Kapitän 1
DB5	39	Randinger	Fußnote	Nickel	145	80	Zwerg	Allrounder	3	4	10	9	9	8	7	10	5	9	8	6				4	7	6		8											Swat 2, Diving Tackle 1, Wrap Up 1
DB6	26	Haftner	Klette	CB	145	83	Zwerg	Manndecker	3	4	9	11	10	9	6	10	5	6	7	5				4	5	4		11											Lockdown 2, Swat 1, Third Down 1
DB7	31	Demmer		S	185	90	Mensch	Libero	3	3	9	8	7	9	5	9	6	9	6	7				4	7	7		10											Ballhawk 1, Third Down 1, Swat 1
DB8	20	Lichtenried		CB	186	81	Elf	Manndecker	3	3	11	12	11	8	4	8	5	7	6	5				4	4	4		10											Lockdown 1, Gunner 1, Swat 1
DB9	28	Taubenhain		CB	186	81	Elf	Manndecker	3	2	10	11	10	8	4	8	5	7	7	5				3	5	4		9											Lockdown 1, Return Ace 1
DB10	37	(geschwärzt)		S	185	90	Mensch	Libero	3	1	8	8	8	9	5	9	7	9	7	7				4	7	7		9											Ballhawk 1
K	7	Wegner		K	183	88	Mensch	Präzision	3	5	5	5	6	5	5	8			11	11														6	12				Ice in the Veins 2, Clutch 1, Third Down 2
P	4	Tramok		P	194	103	Ork	Präzision	3	4	5	5	6	5	6	8	6	5	10	7	1	1				6										6	11	9	Coffin Corner 2, Clutch 1, Third Down 1`,
 gold:`Team	Goldmacher
Niveau Offense	0
Niveau Defense	0
Platz	Nr	Name	Spitzname	Rolle	Größe	Gewicht	Volk	Archetyp	Talent	Grad	Schnelligkeit	Agilität	Fußarbeit	Sprungkraft	Kraft	Ausdauer	Run Awareness	Pass Awareness	Konzentration	Disziplin	Run Blocking	Pass Blocking	Pass Rush	Run Stuffing	Tackling	Fangen	Route Running	Coverage	Genauigkeit kurz	Genauigkeit mittel	Genauigkeit tief	Wurfgeschwindigkeit	Wurftempo	Kickweite	Kickgenauigkeit	Puntweite	Puntplatzierung	Hangtime	Skills
QB	2	Zunder		QB	188	99	Mensch	Kanonenarm	4	8	6	5	8	6	9	8	5	9	10	8									9	9	14	14	12						Tight Spiral 3, Comeback Kid 2, On the Run 1, Red Zone 1, Pocket Presence 1
QB2	5	Flamm	Stichflamme	QB	188	97	Mensch	Kanonenarm	2	3	5	4	8	5	7	8	5	9	9	8									9	10	11	12	10						Tight Spiral 2, Comeback Kid 1
QB3	8	Ostrok	Löschsand	QB	197	106	Ork	Stratege	2	2	3	5	7	5	5	8	6	12	11	8									11	10	7	7	9						Pocket Presence 1, Clutch 1
RB	20	Silberloh	Quecksilber	RB	180	85	Elf	Flitzer	4	5	13	14	11	8	6	7	10	5	7	7	5	5				8	6												Spin Move 2, Juke 2, Return Ace 1
RB2	32	Siedner		RB	144	87	Zwerg	Flitzer	3	3	12	12	9	6	7	9	9	5	7	7	5	4				6	6												Spin Move 2, Juke 1
FB	40	Malmok		FB	191	122	Ork	Vorblocker	2	4	6	4	6	7	12	8	11	7	8	7	11	11				3	3												Pull Lead 1, Drive Block 2, Pancake 1
TE1	85	Lackmann	Lakmus	TE	195	110	Mensch	Fänger	3	5	8	6	7	9	8	9	8	10	11	8	6	5				12	11												Catch in Traffic 2, High Point 1, Toe Tap 1, Red Zone 1
TE2	88	Siebner		TE	155	112	Zwerg	Blocker	2	4	4	6	7	7	12	9	10	8	8	8	11	10				7	5												Drive Block 2, Pancake 1, Punch 1
WR1	83	Jansen		WR	192	92	Ork	Sprinter	4	7	14	11	8	9	5	13	7	7	8	7	5					12	7												YAC Attack 3, Diving Catch 2, Spin Move 1, High Point 1
WR2	14	Petit		WR	187	89	Mensch	Routenläufer	4	8	9	14	14	8	4	9	5	11	12	8	5					9	14												Toe Tap 2, Juke 3, YAC Attack 2, Third Down 1
WR3	10	Leuchtenau		WR	187	76	Elf	Sprinter	3	4	12	11	9	9	3	11	5	8	8	8	5					11	7												YAC Attack 2, Diving Catch 1, Return Ace 1
WR4	81	Quellenried		WR	196	94	Elf	Luftkämpfer	3	4	9	8	10	12	8	8	4	8	10	7	5					11	8												High Point 2, Einhand-Fang 1, Diving Catch 1
WR5	87	Probandt		WR	193	99	Mensch	Luftkämpfer	2	3	9	7	8	11	9	9	5	8	9	7	5					11	9												High Point 1, Einhand-Fang 1, Sichere Hände 1
WR6	11	Irrenloh		WR	187	79	Elf	Sprinter	3	3	12	11	9	9	4	9	5	8	8	7	5					10	7												YAC Attack 1, Spin Move 1, Return Ace 1
WR7	16	Magnussen		WR	191	100	Mensch	Luftkämpfer	2	2	9	7	8	11	8	9	5	8	9	7	5					11	9												High Point 1, Sichere Hände 1
OL1	70	Tummok		LT	198	159	Ork	Räumer	3	5	5	4	5	5	12	9	12	9	9	7	12	7																	Drive Block 2, Anchor 1, Pancake 1, Punch 1
OL2	61	Pechstein	Schwefel	LG	192	138	Mensch	Beschützer	3	4	5	7	11	4	10	8	9	9	8	8	7	12																	Mirror 2, Punch 2
OL3	55	Tieglinger		C	158	129	Zwerg	Beschützer	3	5	3	8	11	3	11	9	9	12	8	9	7	12																	Mirror 1, Punch 2, Anchor 1, Kapitän 1
OL4	66	Selga		RG	198	158	Ork	Räumer	3	4	4	4	5	4	12	8	12	9	8	7	12	7																	Drive Block 2, Pancake 2
OL5	79	Restorff		RT	195	136	Mensch	Beschützer	2	4	4	7	10	4	10	9	9	10	8	8	7	11																	Mirror 1, Anchor 1, Stehaufmännchen 1, Eisenlunge 1
OL6	74	Fassinger		OT	157	141	Zwerg	Räumer	2	3	3	5	6	3	12	9	11	8	8	8	11	7																	Drive Block 1, Anchor 1, Get Low 1
OL7	64	Quirrok	Rührwerk	C	202	160	Ork	Räumer	2	3	4	4	5	4	12	8	11	8	8	8	11	7																	Drive Block 2, Anchor 1
DL1	97	Zischka		DE	195	116	Mensch	Edge Rusher	3	5	11	11	10	6	7	7	7	6	7	6			11	5	7			1											Swim 2, Spin 2, Club 1
DL2	95	Voigt		DT	195	150	Mensch	Bollwerk	3	4	4	4	6	6	12	7	9	7	8	6			5	11	9			1											Shed 2, Get Low 2
DL3	93	Sohlinger		DT	157	137	Zwerg	Bollwerk	2	4	4	4	6	5	12	8	9	6	7	6			5	11	9			1											Shed 1, Get Low 2, Goal Line Stand 1
DL4	98	Rasmok		DE	196	124	Ork	Edge Rusher	3	4	10	9	10	6	9	7	8	6	7	5			11	5	7			1											Swim 2, Spin 1, Third Down 1
DL5	91	Beitz		DE	190	117	Mensch	Edge Rusher	3	3	10	10	9	6	8	8	7	6	7	6			10	5	7			1											Swim 1, Rip 1, Spin 1
DL6	96	Bollosch		DT	195	144	Ork	Durchbrecher	2	2	6	6	6	7	11	6	8	6	7	5			10	6	8			1											Club 1, Rip 1
LB1	51	Salpeter		WILL	189	113	Mensch	Blitzer	4	8	11	10	7	7	12	9	8	7	7	6			14	8	8	6		4											Rip 1, Knock Loose 3, Hit Stick 2, Club 1, Spin 1
LB2	56	Troppmann		MIKE	192	113	Mensch	Allrounder	3	5	8	8	7	8	8	9	8	8	7	9			6	7	9	5		7											Wrap Up 2, Diving Tackle 2, Swat 1
LB3	58	Dubrok	Knall	SAM	192	120	Ork	Blitzer	3	4	9	7	7	7	12	9	8	6	7	5			11	7	8	5		3											Rip 1, Hit Stick 2, Knock Loose 1
LB4	52	Ventinger		LB	153	101	Zwerg	Blitzer	2	4	9	9	7	7	11	10	7	7	7	6			10	7	8	5		4											Rip 1, Hit Stick 2, Club 1
LB5	57	Schildt		LB	188	110	Mensch	Blitzer	2	2	9	8	7	7	10	9	8	6	7	6			9	7	8	5		5											Rip 1, Spin 1
DB1	29	Roth		CB	180	86	Mensch	Balldieb	4	8	10	11	9	11	5	9	6	13	7	4				4	5	14		6											Ballhawk 3, Diving PD 2, Return Ace 1, Knock Loose 1, Sichere Hände 1
DB2	21	Elster		CB	182	80	Elf	Balldieb	5	8	10	11	10	11	4	8	5	15	8	4				4	4	15		9											Ballhawk 3, Swat 2, Sichere Hände 2, Return Ace 1
DB3	37	Gärtner		SS	181	98	Mensch	Box-Safety	3	4	8	9	8	9	10	10	8	6	8	7				9	10	4		5											Hit Stick 2, Eisenlunge 1, Knock Loose 1
DB4	42	Nebelholt		FS	188	79	Elf	Libero	3	5	10	9	9	9	4	8	7	11	7	7				4	8	9		12											Ballhawk 2, Diving PD 1, Return Ace 1, Swat 1
DB5	25	Prisinger		Nickel	147	80	Zwerg	Allrounder	3	4	9	9	9	8	6	10	5	9	8	6				4	8	6		7											Swat 2, Knock Loose 2
DB6	23	Ziehm		CB	182	86	Mensch	Balldieb	3	3	10	9	9	10	5	9	5	10	7	5				4	4	11		8											Ballhawk 2, Sichere Hände 1
DB7	31	Kühlenhain		CB	185	79	Elf	Manndecker	3	3	11	12	11	10	4	8	5	7	7	6				3	5	4		10											Lockdown 2, Swat 1
DB8	34	Mulda		S	185	95	Ork	Libero	2	2	9	8	8	9	6	9	8	10	7	6				4	7	7		10											Ballhawk 1, Third Down 1
K	4	Luntner		K	149	81	Zwerg	Kraft	3	4	4	5	6	4	10	9			8	8														12	6				Ice in the Veins 2, Eisenlunge 1, Clutch 1
P	13	Hochholt	Helium	P	192	89	Elf	Präzision	3	4	5	6	7	5	3	7	5	5	9	8	1	1				6										7	11	10	Coffin Corner 2, Clutch 1, Stehaufmännchen 1`,
 amt:`Team	Amtsschimmel
Niveau Offense	0
Niveau Defense	0
Platz	Nr	Name	Spitzname	Rolle	Größe	Gewicht	Volk	Archetyp	Talent	Grad	Schnelligkeit	Agilität	Fußarbeit	Sprungkraft	Kraft	Ausdauer	Run Awareness	Pass Awareness	Konzentration	Disziplin	Run Blocking	Pass Blocking	Pass Rush	Run Stuffing	Tackling	Fangen	Route Running	Coverage	Genauigkeit kurz	Genauigkeit mittel	Genauigkeit tief	Wurfgeschwindigkeit	Wurftempo	Kickweite	Kickgenauigkeit	Puntweite	Puntplatzierung	Hangtime	Skills
QB	15	Hollerbach		QB	188	101	Mensch	Stratege	4	8	3	6	7	5	6	8	5	14	14	12									14	12	7	8	9						Pocket Presence 2, Quick Release 3, Third Down 2, Kapitän 1
QB2	7	Reimers		QB	186	101	Mensch	Stratege	2	2	3	6	7	5	5	8	5	12	11	9									12	9	7	8	9						Pocket Presence 1, Third Down 1
RB	35	Kladde		RB	186	113	Ork	Brecher	3	5	8	8	9	7	12	11	11	6	12	6	5	6				5	6												Stiff Arm 1, Sichere Hände 2, Third Down 1, Eisenlunge 1
RB2	22	Kruse	Eilsache	RB	181	111	Mensch	Brecher	2	2	8	9	8	7	11	8	9	5	10	7	5	5				6	6												Stiff Arm 1, Sichere Hände 1
FB	43	Muffner	Locher	FB	144	111	Zwerg	Vorblocker	3	4	6	5	6	5	12	10	10	6	8	8	12	10				3	4												Pull Lead 2, Pancake 1, Drive Block 1
TE1	88	Hadda		TE	199	114	Ork	Fänger	3	6	8	5	8	9	9	7	9	10	10	7	6	5				12	11												Catch in Traffic 3, Third Down 1, Sichere Hände 1, Red Zone 1
TE2	85	Stanzner		TE	155	113	Zwerg	Blocker	2	4	4	6	7	7	12	9	10	8	9	8	11	11				7	6												Drive Block 2, Pancake 1, Anchor 1
TE3	89	Ulda		TE	202	129	Ork	Blocker	2	3	5	6	7	8	12	8	10	8	8	7	11	11				7	5												Drive Block 2, Pancake 1
WR1	11	Harms	Umlauf	WR	189	87	Mensch	Routenläufer	3	5	9	12	12	7	4	10	5	11	10	7	5					9	12												Toe Tap 2, Eisenlunge 2, Third Down 1
WR2	80	Ulmenau		WR	187	83	Elf	Routenläufer	3	5	9	12	12	7	3	9	6	11	12	7	5					9	12												Toe Tap 2, Sichere Hände 2, Catch in Traffic 1
WR3	84	Wiechert	Vorgang	WR	189	92	Mensch	Routenläufer	3	4	9	11	12	7	4	9	5	10	11	7	5					9	12												Toe Tap 1, Third Down 2, YAC Attack 1
WR4	87	Ferber		WR	184	85	Mensch	Sprinter	3	4	12	12	8	9	4	11	6	8	8	7	6					11	7												YAC Attack 1, Spin Move 1, Juke 1, Return Ace 1
WR5	82	Waldenrain		WR	190	84	Elf	Routenläufer	3	3	9	12	12	7	3	8	5	9	10	7	5					9	12												Toe Tap 2, Third Down 1
WR6	17	Spaeth		WR	193	100	Mensch	Luftkämpfer	2	2	9	7	8	11	9	9	5	8	8	7	5					11	8												High Point 1, Eisenlunge 1
OL1	72	Berger		LT	194	138	Mensch	Beschützer	5	9	4	9	15	4	10	9	9	12	8	9	7	15																	Mirror 3, Punch 2, Anchor 2, Cut Block 1, Third Down 1
OL2	62	Murrok	Paragraf	LG	196	151	Ork	Techniker	3	5	4	4	7	5	10	8	12	12	11	8	11	12																	Punch 1, Second Level 2, Pancake 1, Pull Lead 1
OL3	55	Kraus		C	196	148	Ork	Techniker	5	9	4	4	8	5	10	9	15	15	12	7	13	13																	Punch 2, Second Level 2, Kapitän 3, Third Down 1, Anchor 1
OL4	69	Pressner	Ablage	RG	154	139	Zwerg	Räumer	3	5	4	6	5	3	12	9	12	8	8	8	12	8																	Drive Block 1, Anchor 2, Get Low 1, Pancake 1
OL5	76	Mittag		RT	194	150	Mensch	Räumer	2	4	5	6	6	5	12	8	11	8	8	8	11	7																	Drive Block 2, Pancake 1, Anchor 1
OL6	75	Hockinger		OT	156	139	Zwerg	Räumer	2	3	3	5	5	3	12	9	11	8	8	8	12	7																	Drive Block 1, Anchor 1, Get Low 1
OL7	64	Hummok		C	201	157	Ork	Räumer	2	3	4	5	5	4	12	8	11	8	8	7	11	7																	Drive Block 2, Anchor 1
DL1	91	Tiedemann	Frist	DE	192	148	Mensch	Bollwerk	2	4	4	5	6	6	12	8	9	7	7	6			5	10	8			1											Shed 1, Eisenlunge 1, Stehaufmännchen 1, Third Down 1
DL2	94	Frey		DT	198	157	Ork	Bollwerk	4	8	4	3	7	6	14	7	12	6	7	5			5	14	10			1											Shed 3, Get Low 2, Rip 2, Goal Line Stand 1
DL3	99	Hennings	Ordner	DT	194	149	Mensch	Bollwerk	3	5	4	5	6	6	12	7	9	6	7	7			5	11	10			1											Shed 2, Get Low 1, Goal Line Stand 1, Rip 1
DL4	96	Eilers		DE	190	118	Mensch	Edge Rusher	3	4	10	10	10	6	7	7	7	6	7	6			10	6	7			1											Swim 2, Spin 1, Third Down 1
DL5	95	Mormok		DT	194	157	Ork	Bollwerk	2	3	4	3	6	7	12	7	9	6	7	5			5	11	9			1											Shed 2, Get Low 1
DL6	92	Saumweber		DE	192	132	Mensch	Durchbrecher	3	3	6	8	6	6	11	7	7	6	7	6			10	6	8			1											Club 1, Eisenlunge 1, Third Down 1
DL7	97	Aufderheide		DE	194	132	Mensch	Durchbrecher	2	2	6	7	6	7	11	6	7	6	7	6			10	6	8			1											Club 1, Rip 1
LB1	52	Schlehengrund		WILL	194	98	Elf	Abdecker	3	5	8	10	9	7	5	8	7	10	7	7			6	5	10	6		12											Swat 2, Third Down 2, Diving Tackle 1
LB2	50	Dreyer		MIKE	193	115	Mensch	Allrounder	5	9	8	7	6	7	9	8	12	11	7	9			6	9	11	5		9											Wrap Up 2, Third Down 3, Swat 1, Kapitän 3
LB3	57	Klammner		SAM	152	106	Zwerg	Aufräumer	3	4	6	6	7	7	11	10	9	7	8	7			6	11	11	5		4											Wrap Up 2, Diving Tackle 1, Shed 1
LB4	54	Lichtenloh		LB	193	101	Elf	Allrounder	2	4	8	8	8	7	7	9	9	7	7	8			6	8	10	5		7											Wrap Up 2, Diving Tackle 1, Third Down 1
LB5	58	Schabner		LB	151	108	Zwerg	Aufräumer	2	3	6	6	7	6	10	10	9	7	7	7			6	11	11	5		4											Wrap Up 2, Diving Tackle 1
DB1	28	Weidengrund	Löschblatt	CB	185	81	Elf	Manndecker	3	5	11	12	12	9	4	8	5	8	7	6				4	5	4		12											Lockdown 2, Swat 2, Third Down 1
DB2	23	Siebert		CB	184	85	Mensch	Allrounder	3	5	10	9	10	9	5	9	5	8	8	8				4	7	7		8											Swat 2, Diving Tackle 2, Third Down 1
DB3	32	Garrusch		SS	186	105	Ork	Box-Safety	3	5	8	7	9	9	11	9	10	7	7	6				10	11	4		5											Hit Stick 2, Wrap Up 2, Knock Loose 1
DB4	40	Anbei		FS	186	83	Elf	Libero	4	8	9	10	10	9	5	8	7	14	7	7				4	7	10		14											Ballhawk 2, Third Down 3, Diving Tackle 1, Swat 1, Kapitän 1
DB5	41	Voss		Nickel	179	87	Mensch	Manndecker	3	4	11	12	11	9	5	9	5	7	8	6				4	6	4		10											Lockdown 1, Swat 2, Third Down 1
DB6	21	Hintze		CB	184	88	Mensch	Allrounder	2	3	10	9	9	8	5	9	5	7	8	7				4	7	6		8											Swat 1, Third Down 1, Diving Tackle 1
DB7	26	Altenforst		CB	186	82	Elf	Allrounder	2	2	10	10	10	9	4	8	5	7	8	7				4	6	6		7											Swat 1, Third Down 1
DB8	37	Mogda	Schlussstrich	S	189	108	Ork	Box-Safety	3	3	8	7	8	9	10	9	9	7	7	6				9	11	4		5											Hit Stick 2, Wrap Up 1
K	1	Sparmann		K	180	89	Mensch	Präzision	3	5	5	6	6	6	5	8			11	11														6	12				Ice in the Veins 2, Clutch 2, Third Down 1
P	6	Querfurth		P	192	99	Mensch	Präzision	3	4	5	5	6	5	5	8	5	5	9	9	1	1				6										5	12	10	Coffin Corner 2, Clutch 1, Third Down 1`};
function ligaAnmelden(){
 for(const[buch,text]of Object.entries(LIGAKADER)){const key="liga_"+buch,t=teamLesen(text);kaderAnmelden(key,t.name,t.kader);
  for(const liste of[TEAMS_O,TEAMS_D])Object.assign(liste[key],{buch,frei:t.frei})}}
ligaAnmelden();
