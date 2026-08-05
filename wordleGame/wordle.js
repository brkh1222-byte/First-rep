const tiles = document.querySelectorAll(".board div");
const keys = document.querySelectorAll(".keyboard button");
const deleteBtn = document.querySelector(".deleteBtn");
const enterBtn = document.querySelector(".enterBtn");
const newGameBtn = document.querySelector("body > button");
const congratulations = document.querySelector(".congrats");
let currentTileIndex = 0;
const secretWord = "BLACK";

function addLetter(letter) {
  if (currentTileIndex >= tiles.length) return;

  if (
    currentTileIndex > 0 &&
    currentTileIndex % 5 === 0 &&
    tiles[currentTileIndex - 1].style.backgroundColor === ""
  )
    return;
  tiles[currentTileIndex].textContent = letter;
  currentTileIndex++;
}

function deleteLetter() {
  if (currentTileIndex > 0) {
    currentTileIndex--;
    tiles[currentTileIndex].textContent = "";
    tiles[currentTileIndex].style.backgroundColor = "";
    tiles[currentTileIndex].style.color = "";
  }
}

function submitGuess() {
  const rowStart = Math.floor((currentTileIndex - 1) / 5) * 5;
  const rowTiles = Array.from(tiles).slice(rowStart, rowStart + 5);

  if (currentTileIndex - rowStart < 5) return;

  const guess = rowTiles.map((tile) => tile.textContent).join("");
  const secretLetters = secretWord.split("");
  const colors = Array(5).fill("#a3adc3");

  for (let i = 0; i < 5; i++) {
    if (guess[i] === secretWord[i]) {
      colors[i] = "#58ac58";
      secretLetters[i] = null;
    }
  }
  for (let i = 0; i < 5; i++) {
    if (colors[i] !== "#58ac58") {
      const foundIndex = secretLetters.indexOf(guess[i]);
      if (foundIndex !== -1) {
        colors[i] = "#f2c135";
        secretLetters[foundIndex] = null;
      }
    }
  }
  if (guess === secretWord) {
    congratulations.textContent = "YOU WON!";
  }

  rowTiles.forEach((tile, index) => {
    const color = colors[index];
    const letter = guess[index];
    setTimeout(() => {
      tile.classList.add("flip");
      setTimeout(() => {
        tile.style.backgroundColor = color;
        tile.style.color = "white";

        tile.classList.remove("flip");

        keys.forEach((key) => {
          if (key.textContent.trim() === letter) {
            if (color === "#58ac58") {
              key.style.backgroundColor = "#58ac58";
              key.style.color = "white";
            } else if (
              color === "#f2c135" &&
              key.style.backgroundColor !== "#58ac58"
            ) {
              key.style.backgroundColor = "#f2c135";
              key.style.color = "white";
            } else if (color === "#a3adc3" && !key.style.backgroundColor) {
              key.style.backgroundColor = "#a3adc3";
              key.style.color = "white";
            }
          }
        });
      }, 250);
    }, index * 300);
  });
}

keys.forEach((key) => {
  key.addEventListener("click", () => {
    if (key.classList.contains("deleteBtn")) {
      deleteLetter();
    } else if (key.classList.contains("enterBtn")) {
      submitGuess();
    } else {
      addLetter(key.textContent.trim());
    }
  });
});
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (key === "Backspace") {
    deleteLetter();
  } else if (key === "Enter") {
    submitGuess();
  } else if (key.length === 1 && key.match(/[a-zA-Z]/)) {
    addLetter(key.toUpperCase());
  }
});

newGameBtn.addEventListener("click", () => {
  congratulations.textContent = "";
  currentTileIndex = 0;
  tiles.forEach((tile) => {
    tile.textContent = "";
    tile.style.backgroundColor = "";
    tile.style.color = "";
  });
  keys.forEach((key) => {
    key.style.backgroundColor = "";
    key.style.color = "";
  });
});
