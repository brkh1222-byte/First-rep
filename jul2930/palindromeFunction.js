const isPalindrome = (str) => {
  return str === str.split("").reverse().join("");
};
console.log(isPalindrome("malayalam"));

const word = "malayalam";
let wordReversed = word.split("").reverse().join("");
console.log(wordReversed);
