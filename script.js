const screen = document.getElementById("screen");

function add(value) {

  screen.value += value;

}


function calculate() {

  try {

    screen.value = eval(screen.value);

  } catch {

    screen.value = "Error";

  }

}


function clearScreen() {

  screen.value = "";

}

function backspace() {

  screen.value = screen.value.slice(0, -1);

}

document.addEventListener("keydown", function (event) {

  const key = event.key;

  if (
    "0123456789+-*/.".includes(key)
  ) {

    add(key);

  }

  else if (key === "Enter") {

    calculate();

  }

  else if (key === "Backspace") {

    backspace();

  }

  else if (key === "Escape") {

    clearScreen();

  }

});