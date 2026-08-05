// const num = 5;

// function add(a, b) {
//   const sum = a + b;
//   return sum;
// }

// const sum = 7;

// function minus(a, b) {
//   return a - b;
// }

// const result = add(add(3, 4), minus(7, 8));

// console.log(result);

function add(a, b, c) {
  const sum = a + b + c;
  return sum;
}
function multiply(a, b) {
  const multiple = a * b;
  return multiple;
}

function divide(a, b) {
  const dividedNumber = a / b;
  return dividedNumber;
}
function remainder(a, b) {
  const rem = a % b;
  return rem;
}
const result = add(multiply(3, 4), divide(8, 2), remainder(5, 3));
console.log(result);
