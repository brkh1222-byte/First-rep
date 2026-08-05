const nums = [1, 4, 6, 3, 7, 8, 2];

const sorted = (nums) => {
  const squares = nums.map((currentElement) => {
    return currentElement * currentElement;
  });
  let squaresSorted = squares.sort((a, b) => a - b);
  return squaresSorted;
};
console.log(sorted(nums));
// Sorting the squares numbers of original array

// Without using method, how can I sort the array above =Selection sort - Ascending
const sorting = (nums) => {
  for (let i = 0; i < nums.length; i++) {
    let maxIndex = i;
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[j] < nums[maxIndex]) {
        maxIndex = j;
      }
    }
    if (maxIndex !== i) {
      let temp = nums[i];
      nums[i] = nums[maxIndex];
      nums[maxIndex] = temp;
    }
    // This swapping lines of code doesn't take values into account, just switches places.
  }
  return nums;
};
console.log(sorting(nums));

// XOR problem

var xorOperation = function (n, start) {
  let nums = [];
  for (let i = 0; i < n; i++) {
    nums.push(start + i * 2);
  }
  return nums;
};
console.log(xorOperation(5, 0));
