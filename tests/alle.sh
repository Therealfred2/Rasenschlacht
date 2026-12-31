#!/usr/bin/env bash
# Lässt alle schnellen Tests laufen. Aufruf: bash tests/alle.sh [Ordner für die Ausgaben]
cd "$(dirname "$0")/.." || exit 1
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
out="${1:-$(mktemp -d)}"; mkdir -p "$out"; fehler=0
lauf(){ name=$1; shift
 if timeout 400 node "tests/$name.js" "$@" >"$out/$name.txt" 2>&1; then echo "ok      $name"; else echo "FEHLER  $name"; fehler=1; fi }
lauf spiel 30;  lauf special 100;  lauf kickoff 100;  lauf fieldgoal 200;  lauf drill 60;  lauf defense 3;  lauf ruecklauf 12
lauf spielzug;  lauf bluff;  lauf coach;  lauf trick 100;  lauf profil index.html;  lauf zufall;  lauf koerper;  lauf warnung;  lauf ausdauer;  lauf wechsel;  lauf skills;  lauf fangen;  lauf paket;  lauf paket2;  lauf lose;  lauf halten;  lauf ballwechsel;  lauf sacks;  lauf kader;  lauf lage;  lauf allgemein;  lauf fangregel;  lauf stepup;  lauf teams;  lauf statistik;  lauf nfl 10
echo "Ausgaben: $out"; exit $fehler
