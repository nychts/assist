// Blitzklick: misst die Reaktionszeit und ruft nach jeder Runde neueZeit(ms) auf.
// Diese Datei musst du nicht ändern. Deine Funktionen stehen in highscore.js.

let zustand = "bereit";   // bereit, warten, gelb
let startzeit = 0;
let wecker = 0;
let flaeche = document.getElementById("flaeche");

function tippe() {
  if (zustand === "bereit") {
    zustand = "warten";
    flaeche.textContent = "Warte auf Gelb ...";
    wecker = setTimeout(werdeGelb, 1000 + Math.random() * 2500);
  } else if (zustand === "warten") {
    clearTimeout(wecker);
    zuruecksetzen();
    zeige("Zu früh! Diese Runde zählt nicht.");
  } else {
    let ms = Math.round(performance.now() - startzeit);
    zuruecksetzen();
    neueZeit(ms);
  }
}

function werdeGelb() {
  zustand = "gelb";
  startzeit = performance.now();
  flaeche.className = "jetzt";
  flaeche.textContent = "Klick!";
}

function zuruecksetzen() {
  zustand = "bereit";
  flaeche.className = "";
  flaeche.textContent = "Nächste Runde";
}

// zeigt einen Text unter der Fläche an
function zeige(text) {
  document.getElementById("meldung").textContent = text;
}

// löscht alle Zeilen der Anzeige
function leere() {
  document.getElementById("liste").textContent = "";
}

// hängt unten eine Zeile an die Anzeige an
function zeile(text) {
  let neu = document.createElement("div");
  neu.textContent = text;
  document.getElementById("liste").appendChild(neu);
}
