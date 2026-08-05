const str = "Hello";
for (let i = 0; i < str.length; i++) {
  console.log(str[i]);
}
//Specific index inside the string
console.log(str[1]);

//Includes - print true, false
console.log(str.includes("el"));

//Split
const arr = str.split("");
console.log(arr);

//Slice
const sliced = str.slice(0, 2);
console.log(sliced);

//Replace
const a = str.replaceAll("l", "y");
console.log(a);

//toLowerCase toUpperCase
const b = str.toUpperCase();
console.log(b);

//Make o in Hello upper case
const arr2 = str.split("");
arr2[arr2.length - 1] = arr2[arr2.length - 1].toUpperCase();
console.log(arr2.join(""));
