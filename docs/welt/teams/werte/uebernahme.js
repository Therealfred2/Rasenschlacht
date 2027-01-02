// Baut aus den *_spiel.tsv die Datei kader_spiel.js: die acht Ligateams, fertig zum Einbauen als js/kader.js.
// Aufruf: node docs/welt/teams/werte/uebernahme.js     Anleitung: uebernahme.md
const fs=require('fs'),ALLE="falken rammer sturm mauer jaeger schatten gold amt".split(" ");
const text=t=>fs.readFileSync(`${__dirname}/${t}_spiel.tsv`,'utf8').trim();
for(const t of ALLE)if(/[`\\]|\$\{/.test(text(t)))throw Error(t+": Zeichen, die im Text nicht stehen dürfen");
fs.writeFileSync(__dirname+'/kader_spiel.js',`// KADER: die acht Teams der Liga als Tabellen, gleiches Format wie ein eigenes Team (js/teams.js).
// Nicht von Hand ändern: erzeugt von docs/welt/teams/werte/uebernahme.js aus den Profilen der Welt.
// Der Schlüssel ist der des Playbooks und des Trainers; in den Teamlisten heißt das Team "liga_" + Schlüssel.
const LIGAKADER={
${ALLE.map(t=>` ${t}:\`${text(t)}\``).join(",\n")}};
function ligaAnmelden(){
 for(const[buch,text]of Object.entries(LIGAKADER)){const key="liga_"+buch,t=teamLesen(text);kaderAnmelden(key,t.name,t.kader);
  for(const liste of[TEAMS_O,TEAMS_D])Object.assign(liste[key],{buch,frei:t.frei})}}
ligaAnmelden();
`);
console.log(`kader_spiel.js: ${(fs.statSync(__dirname+'/kader_spiel.js').size/1024).toFixed(0)} KB`);
