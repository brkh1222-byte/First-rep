//Bubble sort
// Insertion sort
// Selections sort

const swap = (arr, i, j) => {
  const temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
};

const bubbleSort = (arr) => {
  for (let k = 0; k < arr.length; k++) {
    for (let i = 0; i < arr.length - 1 - k; i++) {
      if (arr[i] > arr[i + 1]) {
        swap(arr, i, i + 1);
      }
    }
  }
  return arr;
};
console.log(bubbleSort([2, 4, 3, 6, 5, 7, 8]));
