let caselles = document.getElementsByClassName("casella");
let missatge = document.getElementById("missatge");
let btnReiniciar = document.getElementById("reiniciar");

let jugador = "X";
let finalitzat = false;

let combinacions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

for (let i = 0; i < caselles.length; i++) {
  caselles[i].addEventListener("click", function () {

    if (finalitzat === true) {
      return;
    }

    if (caselles[i].textContent !== "") {
      return;
    }

    caselles[i].textContent = jugador;

    if (hiHaGuanyador() === true) {
      missatge.textContent = "Guanyador: " + jugador;
      finalitzat = true;
      return;
    }

    if (hiHaEmpat() === true) {
      missatge.textContent = "Empat";
      finalitzat = true;
      return;
    }

    if (jugador === "X") {
      jugador = "O";
    } else {
      jugador = "X";
    }
  });
}

btnReiniciar.addEventListener("click", function () {
  reiniciarJoc();
});

function hiHaGuanyador() {
  for (let i = 0; i < combinacions.length; i++) {
    let a = combinacions[i][0];
    let b = combinacions[i][1];
    let c = combinacions[i][2];

    if (
      caselles[a].textContent !== "" &&
      caselles[a].textContent === caselles[b].textContent &&
      caselles[a].textContent === caselles[c].textContent
    ) {
      return true;
    }
  }
  return false;
}

function hiHaEmpat() {
  for (let i = 0; i < caselles.length; i++) {
    if (caselles[i].textContent === "") {
      return false;
    }
  }
  return true;
}

function reiniciarJoc() {
  for (let i = 0; i < caselles.length; i++) {
    caselles[i].textContent = "";
  }
  jugador = "X";
  finalitzat = false;
  missatge.textContent = "";
}
