// function createAdder(a) {
//     return function add(b) {
//         const sum = a + b;
//         return sum;
//     }
// }
// const added = createAdder(7);
// added(2);
// console.log(added(2));

const sort = (arr) => {
  //1,4,6,3,5
  for (let k = 0; k < arr.length; k++) {
    let minIndex = k;

    for (let i = k; i < arr.length; i++) {
      if (arr[minIndex] > arr[i]) {
        minIndex = i;
      }
    }

    const temp = arr[k];
    arr[k] = arr[minIndex];
    arr[minIndex] = temp;
  }
  return arr;
};

var numberGame = function (nums) {
  const sorted = sort(nums);
  const arr = [];
  for (let i = 0; i < sorted.length; i += 2) {
    arr.push(sorted[i + 1]);
    arr.push(sorted[i]);
  }
  return arr;
};
const nums = [1, 8, 5, 4, 7, 6, 9, 11];
console.log(numberGame(nums));
