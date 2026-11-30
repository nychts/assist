let klicks = 0;

function muster(nr) {
  schalte(nr);
}

function klick(nr) {
  muster(nr);
  klicks = klicks + 1;
  zeige("Klicks: " + klicks);
}

function neuesSpiel() {
  muster(6);
  muster(12);
}
