// Lichter-Rätsel: baut 25 Lampen (Nummer 0 bis 24).
// Diese Datei musst du nicht ändern. Die Spielregeln stehen in regeln.js.

for (let i = 0; i < 25; i++) {
  let lampe = document.createElement("div");
  lampe.className = "lampe";
  lampe.id = "f" + i;
  lampe.textContent = i;
  // Ereignis: Ein Klick auf Lampe 7 ruft klick(7) auf.
  lampe.setAttribute("onclick", "klick(" + i + ")");
  document.getElementById("feld").appendChild(lampe);
}

// schaltet eine Lampe um: an wird aus, aus wird an
function schalte(nr) {
  let lampe = document.getElementById("f" + nr);
  if (lampe === null) {
    console.warn("Lampe " + nr + " gibt es nicht. Erlaubt sind 0 bis 24.");
    return;
  }
  lampe.classList.toggle("an");
}

// schaltet alle Lampen aus
function alleAus() {
  for (let i = 0; i < 25; i++) {
    document.getElementById("f" + i).classList.remove("an");
  }
}

// liefert die Anzahl der Lampen, die an sind (brauchst du erst in Einzelstunde 6)
function anzahlAn() {
  return document.querySelectorAll(".an").length;
}

function zeige(text) {
  document.getElementById("meldung").textContent = text;
}
