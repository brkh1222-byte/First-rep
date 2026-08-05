const minusBtn = document.querySelector(".container > button:nth-of-type(1)");
const addBtn = document.querySelector(".container > button:nth-of-type(2)");
const numberContainer = document.querySelector(".container h1");
const multiplyBtn = document.querySelector(
  ".container > button:nth-of-type(3)",
);
const divideBtn = document.querySelector(".container > button:nth-of-type(4)");

let count = 0;

minusBtn.addEventListener("click", () => {
  count--;
  numberContainer.textContent = count;
});
addBtn.addEventListener("click", () => {
  count++;
  numberContainer.textContent = count;
});
multiplyBtn.addEventListener("click", () => {
  count *= 3;
  numberContainer.textContent = count;
});
divideBtn.addEventListener("click", () => {
  count /= 3;
  numberContainer.textContent = count;
});
