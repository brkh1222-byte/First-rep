const tiles = document.querySelectorAll(".board div");
const keys = document.querySelectorAll(".keyboard button");
const deleteBtn = document.querySelector(".deleteBtn");
const enterBtn = document.querySelector(".enterBtn");
const newGameBtn = document.querySelector("body > button");

let currentTileIndex = 0;
const secretWord = "APPLE";

function addLetter(letter) {
  if (currentTileIndex < tiles.length) {
    tiles[currentTileIndex].textContent = letter;
    currentTileIndex++;
  }
}

function deleteLetter() {
  if (currentTileIndex > 0) {
    currentTileIndex--;
    tiles[currentTileIndex].textContent = "";
  }
}

function submitGuess() {
  const rowStart = Math.floor((currentTileIndex - 1) / 5) * 5;
  const rowTiles = Array.from(tiles).slice(rowStart);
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
  tiles.forEach((tile) => (tile.textContent = ""));
  currentTileIndex = 0;
});
