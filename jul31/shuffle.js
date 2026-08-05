// const numbers = [1, 2, 3, 4, 5];
// const shuffled = numbers
//   .map((value) => ({ value, sort: Math.random() }))
//   .sort((a, b) => a.sort - b.sort)
//   .map(({ value }) => value);

// console.log(shuffled);

// function shuffle(array) {
//   for (let i = array.length - 1; i > 0; i--) {
//     // Pick a random index from 0 to i
//     const j = Math.floor(Math.random() * (i + 1));

//     [array[i], array[j]] = [array[j], array[i]];
//   }
//   return array;
// }

// // Example usage:
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// console.log(shuffle(numbers));

// const arr = [1, 2, 3, 4, 5];

// const shuffled = [];
// for (let i = 0; i < arr.length; i++) {
//   let num = Math.random() * 10 - arr[arr.length - 1];
//   if (Math.random() * 10 > arr[arr.length - 1]) {
//     shuffled.push(num);
//   } else {
//     shuffled.push(Math.random() * 10);
//   }
// }
// console.log(shuffled);
// const arr = [1, 2, 3, 4, 5];
// const shuffled = [];

// SIMPLE ALGORITHM
// const swap = (arr, i, j) => {
//   let temp = arr[i];
//   arr[i] = arr[j];
//   arr[j] = temp;
// };

// for (let i = arr.length - 1; i >= 0; i--) {
//   const randomIndex = Math.round(Math.random() * i);
//   shuffled.push(arr[randomIndex]);
//   swap(arr, i, randomIndex);
// }

// console.log(shuffled);
// SIMPLE ALGORITHM

// Fisher-Yates algorithm
const numbers = [1, 2, 4, 8, 5, 6];

function shuffle(array) {
  // Loop backwards through the array
  for (let i = array.length - 1; i > 0; i--) {
    // Pick a random index from 0 to i
    const randomIndex = Math.floor(Math.random() * (i + 1));

    // Swap the current item with the random item
    const temp = array[i];
    array[i] = array[randomIndex];
    array[randomIndex] = temp;
  }
}

shuffle(numbers);
console.log(numbers);
// Fisher-Yates algorithm
