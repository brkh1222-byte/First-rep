const boxes = document.querySelectorAll(".container div");
const resetBtn = document.querySelector(".reset");
const congratulations = document.querySelector(".congrats");
const board = [
  1, 2, 4, 8, 5, 6, 4, 2, 6, 1, 5, 8, 3, 3, 9, 9, 7, 7, 10, 10, 11, 11, 12, 12,
];
let openIndex = [];
let randomOrder = [];
for (let i = 0; i < boxes.length; i++) {
  boxes[i].addEventListener("click", () => {
    if (openIndex.length >= 2 || openIndex.includes(i)) return;

    boxes[i].textContent = board[i];
    openIndex.push(i);
    if (openIndex.length === 2) {
      const [a, b] = openIndex;
      if (board[a] === board[b]) {
        boxes[a].classList.add("matched");
        boxes[b].classList.add("matched");
        openIndex = [];
        const checkWinner = checkWin();
        if (checkWinner === true) {
          congratulations.textContent =
            "WINNER!!! YOU ABSOLUTE BEAST OF AN INTELLECT!!!";
          setTimeout(() => {
            congratulations.textContent = "";
            for (let j = 0; j < boxes.length; j++) {
              boxes[j].textContent = "";
              boxes[j].classList.remove("matched");
            }
            openIndex = [];
            shuffle(board);
          }, 8000);
        }
      } else {
        setTimeout(() => {
          openIndex = [];
          boxes[a].textContent = "";
          boxes[b].textContent = "";
        }, 1000);
      }
    }
  });
}
const checkWin = () => {
  for (let i = 0; i < boxes.length; i++) {
    if (boxes[i].textContent === "") {
      return false;
    }
  }
  return true;
};

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[randomIndex];
    array[randomIndex] = temp;
  }
  return array;
}
console.log(shuffle(board));

resetBtn.addEventListener("click", () => {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].textContent = "";
    boxes[i].classList.remove("matched");
    shuffle(board);
  }
});

// const color = () => {
//     for (let i = 0; i < boxes.length; i++) {
//         boxes[i]
//     }
// }
