// const me = {
//   name: "Berkh",
//   age: 17,
//   birthDate: 20081222,
//   address: "UB",
//   height: [120, 160, 180],
//   workPlace: {
//     name: "PineCone",
//     address: "GurvanGal",
//   },
//   printDate: function () {
//     console.log(this.birthDate);
//   },
// };
// me.printDate();

//arr.method ((currentElement index (arr butneeree)) => {})

const arr = [1, 2, 3, 4, 5];
//function() {}
//() => {}
const squares = arr.map((currentElement) => {
  return currentElement * currentElement;
});
console.log(squares);

const triples = arr.map((currentElement) => {
  return currentElement * 3;
});
console.log(triples);
const addition = arr.map((currentElement) => {
  return currentElement + currentElement;
});
console.log(addition);

const filtered = arr.filter((currentElement, index) => {
  return currentElement > 3 && index < 4;
});
console.log(filtered);
//arr.filter shalgah nuhtsuluu return hiine, but always returns array.

const finding = arr.find((item, index) => {
  return item > 3 && index < 5;
});
console.log(finding);
//returns the first element which fulfils the finding filter, does not return array, only an individual number.

const arr2 = [...arr]
  .sort((a, b) => a - b)
  .map((item) => item * item)
  .filter((item) => item > 10);

console.log(arr2);
// method chain
