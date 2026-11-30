let zeiten = [];

function neueZeit(ms) {
  zeige(ms + " ms");
}

function zeigeZeiten() {
  leere();
  for (let i = 0; i < zeiten.length; i++) {
    zeile("Runde " + (i + 1) + ": " + zeiten[i] + " ms");
  }
}

function besteZeit() {
  let beste = zeiten[0];
  // hier fehlt die Schleife
  return beste;
}
