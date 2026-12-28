// ZUFALL: alle Würfel und Entscheidungen des Computers kommen aus dieser einen Quelle.
// Gleicher Startwert und gleiche Eingaben ergeben dasselbe Spiel (Grundlage für Multiplayer und Replays).
// Nur Spiellogik darf rnd() aufrufen, nie das Zeichnen: sonst hinge der Verlauf von der Anzeige ab.
let zufallsStand=0;
function startwert(s){zufallsStand=s>>>0}
function rnd(){ // Mulberry32: rechnet mit 32-Bit-Ganzzahlen und ist in jedem Browser gleich
 let t=zufallsStand=(zufallsStand+0x6D2B79F5)>>>0;
 t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);
 return((t^t>>>14)>>>0)/4294967296}
startwert(Date.now()^Math.random()*4294967296);
