//Өгөгдсөн массивын гишүүдийн нийлбэрийг ол.
// const arr = [1, 2, 3, 4, 5, 8, 7, 6];

// let sum = 0;

// for (let i = 0; i < arr.length; i++) {
//   sum += arr[i];
// }
// console.log(sum);

// const sum = (arr) => {
//   let total = 0;
//   for (let i = 0; i < arr.length; i++) {
//     total += arr[i];
//   }
//   return total;
// };

// const numbers = [1, 2, 3, 4, 5, 6];
// console.log(sum(numbers));

//Өгөгдсөн массивын 0-ээс их элементүүдийн нийлбэрийг ол.
// const arr = [1, 2, 3, 4, -5];
// let sum = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] > 0) {
//     sum += arr[i];
//   }
// }
// console.log(sum);
// const sum = (arr) => {
//   let total = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > 0) {
//       total += arr[i];
//     }
//   }
//   return total;
// };
// const numbers = [1, -1, 1, -2, 3];
// console.log(sum(numbers));

// Өгөгдсөн массивын хамгийн бага элементийг ол.
// const arr = [1, 4, 3, 4, -5, -9];
// let lowest = arr[0];
// for (let i = 0; i < arr.length; i++) {
//   if (lowest > arr[i]) {
//     lowest = arr[i];
//   }
// }
// console.log(lowest);

// const min = (arr) => {
//   let lowest = arr[0];
//   for (let i = 0; i < arr.length; i++) {
//     if (lowest > arr[i]) {
//       lowest = arr[i];
//     }
//   }
//   return lowest;
// };
// const numbers = [1, 3, 4, 5, 7, -2, -4, 69];
// console.log(min(numbers));
// Өгөгдсөн массивын хамгийн их элемент хэд дэх нь вэ? Хэрэв хамгийн их элементийн тоо 1-ээс олон бол бага дугаарыг нь хэвлэнэ.

// const arr = [1, -2, 3, 5, -7];
// let max = arr[0];
// let b;
// for (let i = 0; i < arr.length; i++) {
//   if (max < arr[i]) {
//     max = arr[i];
//     b = i;
//   }
// }
// console.log(b);
// const max = (arr) => {
//   let highest = arr[0];
//   let b;
//   for (let i = 0; i < arr.length; i++) {
//     if (highest < arr[i]) {
//       highest = arr[i];
//       b = i;
//     }
//   }
//   return highest;
// };
// const numbers = [1, 3, 5, 6, 7, 4, 6, 7, 8, 11];
// console.log(max(numbers));

//  Өгөгдсөн Массивийн элэментүүдийг эсрэг дарааллаар буцаа

// const arr = [1, 2, 3];

// let temp = arr[0];
// arr[0] = arr[2];
// arr[2] = temp;

// console.log(arr);

// const arr = [1, 2, 4, 6, 8, 9];
// let temp = arr[0];
// arr[0] = arr[5];
// arr[5] = temp;
// let temp1 = arr[1];
// arr[1] = arr[4];
// arr[4] = temp1;
// let temp2 = arr[2];
// arr[2] = arr[3];
// arr[3] = temp2;
// console.log(arr);

// let b = [];
// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// for (let i = arr.length - 1; i >= 0; i--) {
//   b.push(arr[i]);
// }
// console.log(b);

// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// for (let i = 0; i < arr.length / 2; i++) {
//   let temp = arr[i];
//   arr[i] = arr[arr.length - 1 - i];
//   arr[arr.length - 1 - i] = temp;
// }
// console.log(arr);

// Хөрш элэментүүдээсээ их буюу орой элэментүүдийн тоог буцаа

// const arr = [1, 4, 7, 2, 9, -3];
// let count = 0;
// for (let i = 1; i < arr.length - 1; i++) {
//   if (arr[i] > arr[i - 1] && arr[i] > arr[i + 1]) {
//     count++;
//   }
// }
// console.log(count);

// Өгөгдсөн массивийн бүх хосыг хэвлэ

// const arr = [1, 2, 3, 4, 5, 6];
// for (let i = 0; i < arr.length - 1; i++) {
//   for (let j = i + 1; j < arr.length; j++) {
//     console.log(arr[i], arr[j]);
//   }
// }

// Массив болон тоо өгөгдөв. Нийлбэр нь өгөгдсөн тоотой тэнцүү байдаг хосын тоог ол

// const arr = [1, 9, 5, 6, 4];
// const num = 10;
// let count = 0;
// for (let i = 0; i < arr.length - 1; i++) {
//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[i] + arr[j] === num) {
//       count++;
//     }
//   }
// }
// console.log(count);

// Өгөгдсөн 2 массивийн огтлолцлыг ол
// const firstArr = [1, 2, 3, 5, 7, 8, 9];
// const secondArr = [0, 2, 4, 5, 6, 9, 1];
// for (let i = 0; i < firstArr.length; i++) {
//   for (let j = 0; j < secondArr.length; j++) {
//     if (firstArr[i] === secondArr[j]) {
//       console.log(secondArr[j]);
//     }
//   }
// }

// Өгөгдсөн массивийн сөрөг тоонуудыг зүүн талд нь байрлуул
// const arr = [1, -3, 6, -7, 5, 9, -1, -10, -9, -3];
// let j = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] < 0) {
//     let temp = arr[i];
//     arr[i] = arr[j];
//     arr[j] = temp;
//     j++;
//   }
// }
// console.log(arr);

// Дараалсан тоонуудаас бүрдэх массив өгөгдөх байсан боловч 1 тоо нь дутуу байв. Тэр тоог ол
// const arr = [3, 5, 6, 7, 8];
// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] !== arr[i - 1] + 1) {
//     console.log(arr[i] - 1);
//   }
// }
const findMissingNumber = (arr) => {};

// Count Occurrences: Count how many times a number appears in an array
// const arr = [1, 1, 1, 2, 2, 3, 4, 5, 5];
// let main = 1;
// let count = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] === main) {
//     count++;
//   }
// }
// console.log(count);

// Check if Number Exists: Return true if a number exists in the array
// const arr = [1, 3, 5, 7, 9];
// let num = 6;
// let result = false;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] === num) {
//     result = true;
//   }
// }
// console.log(result);

// Find Second Largest: Find the second largest number in an array
// const arr = [1, 3, 45, 25, 3];
// let max = arr[0];
// let max2 = arr[0];

// for (let i = 0; i < arr.length; i++) {
//   if (max < arr[i]) {
//     max = arr[i];
//   }
// }
// for (let i = 0; i < arr.length; i++) {
//   if (max2 < arr[i] && arr[i] < max) {
//     max2 = arr[i];
//   }
// }
// console.log(max2);

// Rotate Array: Rotate array right by k positions - Using reverse functions

// function reverse(arr, start, end) {
//   while (start < end) {
//     let temp = arr[start];
//     arr[start] = arr[end];
//     arr[end] = temp;
//     start++;
//     end--;
//   }
// }

// function rotateclockwise(arr, k) {
//   const n = arr.length;
//   if (n === 0) return;

//   k = k % n;

//   reverse(arr, n - k, n - 1);

//   reverse(arr, 0, n - k - 1);

//   reverse(arr, 0, n - 1);
// }

// let arr = [1, 2, 3, 4, 5, 6];
// let k = 1;
// for (let i = 0; i < arr.length; i++) {

// }
// Rotate Array: Rotate array right by k positions - My method
// let arr = [1, 2, 3, 4, 5, 6];
// let temp = arr[1];
// arr[1] = arr[0];
// arr[0] = temp;

// let temp1 = arr[2];
// arr[2] = arr[1];
// arr[1] = temp1;

// let temp2 = arr[3];
// arr[3] = arr[2];
// arr[2] = temp2;

// let temp3 = arr[4];
// arr[4] = arr[3];
// arr[3] = temp3;

// let temp4 = arr[5];
// arr[5] = arr[4];
// arr[4] = temp4;
// console.log(arr);
// let arr = [1, 2, 3, 4, 5, 6];
// let k = 3;
// for (let j = 1; j <= k; j++) {
//   for (let i = 1; i < arr.length; i++) {
//     let temp = arr[i];
//     arr[i] = arr[i - 1];
//     arr[i - 1] = temp;
//   }
// }

// console.log(arr);

// Remove Duplicates (preserve order): Remove duplicate numbers while keeping first occurrence
// const arr = [1, 3, 4, 3, 6, 11, 7, 1, 4, 7];
// let result;
// let arr2;
// for (let i = 0; i < arr.length - 1; i++) {
//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[i] === arr[j]) {
//       result = arr[i];
//     }
//   }
// }
// console.log(result);

//shine array uusgeh esvel duplicated number uudiig undefined bolgoh

// const arr = [1, 1, 1, 2, 2, 3, 4, 5, 5];
// let main = 1;
// let count = 0;
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] === main) {
//     count++;
//   }
// }
// console.log(count);
// Factorial Sum: Return sum of factorials of each number in array

// Array Rotation Check: Check if arr2 is rotation of arr1

// const checkRotation = (arr1, arr2) => {
//   if (arr1.length !== arr2.length) return false;

//   for (let i = 0; i < arr1.length; i++) {
//     const rotatedArr = rotateArray(arr1, i);

//     let isRotate = true;

//     for (let j = 0; j < arr2.length; j++) {
//       if (arr2[j] !== rotateArray[j]) {
//         isRotate = false;
//       }
//     }
//     if (isRotate === true) return true;
//   }

//   return false;
// };
// console.log(checkRotation([1, 2, 3, 5, 6], [6, 1, 2, 3, 5]));

// Merge Two Sorted Arrays: Merge two sorted arrays into one sorted array

// Diagonal Sum of Matrix: Calculate sum of main diagonal in a square matrix
// const arr = [
//   [1, 2, 3, 4],
//   [5, 6, 7, 8],
//   [9, 10, 11, 12],
//   [13, 14, 15, 16],
// ];

// let sum = 0;
// for (let i = 0; i < arr.length; i++) {
//   sum += arr[i][i];
// }

// let sum2 = 0;
// for (let i = 0; i < arr.length; i++) {
//   sum2 += arr[i][arr.length - 1 - i];
// }
// console.log(sum + sum2);

// Merge Two Sorted Arrays: Merge two sorted arrays into one sorted array

// const mergeArr = (arr1, arr2) => {
//   const mergedArr = [];

//   let i = 0,
//     j = 0;

//   while (i < arr1.length || j < arr2.length) {
//     if (j >= arr2.length) {
//       mergedArr.push(arr1[i]);
//       i++;
//     } else if (i >= arr1.length) {
//       mergedArr.push(arr2[j]);
//       j++;
//     } else if (arr1[i] < arr2[j]) {
//       mergedArr.push(arr1[i]);
//       i++;
//     } else {
//       mergedArr.push(arr2[j]);
//       j++;
//     }
//   }
//   return mergedArr;
// };
// console.log(mergeArr([1, 3, 5, 7, 9], [2, 4, 6, 8]));
