// const greatest = (arr) => {
//   let max = arr[0];
//   for (let i = 0; i < arr.length; i++) {
//     if (max < arr[i]) {
//       max = arr[i];
//     }
//   }
//   return max;
// };
// console.log(greatest([3, 4, 6]));

// var calPoints = function (operations) {
//   let arr = [];
//   for (let i = 0; i < operations.length; i++) {
//     if (operations[i] === "C") {
//       arr.pop();
//     } else if (operations[i] === "D") {
//       arr.push(arr[arr.length - 1] * 2);
//     } else if (operations[i] === "+") {
//       arr.push(arr[arr.length - 1] + arr[arr.length - 2]);
//     } else {
//       arr.push(Number(operations[i]));
//     }
//   }
//   let sum = 0;
//   for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum;
// };
// const operations = ["5", "2", "C", "D", "+"];
// console.log(calPoints(operations));

var calPoints = function (operations) {
  let arr = [];
  for (let i = 0; i < operations.length; i++) {
    if (!isNaN(operations[i])) {
      arr.push(Number(operations[i]));
    } else if (operations[i] === "C") {
      arr.pop();
    } else if (operations[i] === "D") {
      arr.push(arr[arr.length - 1] * 2);
    } else if (operations[i] === "+") {
      arr.push(arr[arr.length - 1] + arr[arr.length - 2]);
    }
  }
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
};
const operations = ["5", "-2", "4", "C", "D", "9", "+", "+"];
console.log(calPoints(operations));
