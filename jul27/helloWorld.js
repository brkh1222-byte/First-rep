// console.log(sum(3,40));
// function createAdder(a) {
//     function f(b) {
//         const sum = a+b;
//         return sum;
//     }
//     return f;
// }
// const f = createAdder(5);
// console.log(f(9));

// function createFunction() {             *function within function
//     function f(a, b) {
//         const sum = a + b;
//         return sum;
//     }
//     return f;
// }
// const f = createFunction();
// console.log(f(3, 4)); // 7

// function sum( a, b) {         *1st method
//     const sum = a + b;
//     return sum;
// }
// console.log(sum(3,4));

// const sum = function(a,b) {    *2nd method
//     const addition = a + b;
//     return addition;
// }
// console.log(sum(4,6));

// const sum = (a,b) => {     *3rd method
//     const addition = a + b;
//     return addition;
// }
// const sum = (a,b) => a + b;    *easier
// console.log(sum(9,8));

//  const result = (function(a,b) { const sum = a + b; return sum; }) (3,4);     * Immediately Invoked Function Expression 4th method
// console.log(result);

var createHelloWorld = function () {
  return function () {
    return "Hello World";
  };
};
const f = createHelloWorld();
f();
console.log(f());
