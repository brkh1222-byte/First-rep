//1st Method
const isPalindrome = (s) => {
  for (let i = 0; i < s.length / 2; i++) {
    if (s[i] !== s[s.length - 1 - i]) {
      return false;
    }
  }
  return true;
};
const s = "malayalam";
console.log(isPalindrome(s));

//2nd Method
const isPalindrome2 = (s) => {
  let reversed = "";

  for (let i = s.length - 1; i >= 0; i--) {
    reversed = reversed + s[i];
  }

  return reversed === s;
  // if (reversed ===s) {
  //     return true;
  // } else {
  //     return false;
  // }
};
console.log(isPalindrome2("malayalam"));

// 3rd Method
const isPalindrome3 = (s) => {
  return s === s.split("").reverse().join("");
};
console.log(isPalindrome3("malayalam"));
