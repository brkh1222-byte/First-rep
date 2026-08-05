// const num = 0;

// if (num > 0) {
//   console.log("Positive");
// } else if (num === 0) {
//   console.log("Neither");
// } else {
//   console.log("Negative");
// }

// const num = 6;
// let num2 = num % 2;
// if (num2 === 0) {
//   console.log("Even");
// } else {
//   console.log("Odd");
// }

// const num1 = 100;
// const num2 = 7;

// if (num1 > num2) {
//   console.log("num1");
// } else {
//   console.log("num2");
// }

// let score = 85;
// let grade;
// if (score >= 90) {
//   grade = "A";
// } else if (score >= 80) {
//   grade = "B";
// } else if (score >= 70) {
//   grade = "C";
// } else if (score >= 60) {
//   grade = "D";
// } else {
//   grade = "F";
// }
// console.log("Grade: " + grade);

// let age = 98;
// let ticketPrice;
// if (age < 12) {
//   ticketPrice = "5";
// } else if (age < 18) {
//   ticketPrice = "10";
// } else if (age < 60) {
//   ticketPrice = "20";
// } else {
//   ticketPrice = "15";
// }
// console.log("Ticket Price: " + ticketPrice);

// let year = 1900;
// if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) {
//   console.log(year + " is a leap year");
// } else {
//   console.log(year + " is not a leap year");
// }

// let price = 200;
// let discount;
// if (price >= 100) {
//   discount = 20;
// } else if (price >= 50) {
//   discount = 10;
// } else {
//   discount = 0;
// }
// console.log("Discount: " + discount + "%");

// const height_in_m = 1.83;
// const weight_in_kg = 65;
// let BMI = weight_in_kg / (height_in_m * height_in_m);
// if (BMI <= 18.4) {
//   console.log("Underweight");
// } else if (BMI < 24.9) {
//   console.log("Normal");
// } else if (BMI < 39.9) {
//   console.log("Overweight");
// } else {
//   console.log("Obese");
// }

// const secret_number = 12;
// let guess = 27;
// if (guess > secret_number) {
//   console.log("higher");
// } else if (guess < secret_number) {
//   console.log("lower");
// } else {
//   console.log("correct");
// }

let currentTime = new Date();
let currentHour = currentTime.getHours();
let greeting;

if (currentHour < 12) {
  greeting = "Good morning";
} else if (currentHour < 18) {
  greeting = "Good evening";
} else {
  greeting = "Good evening";
}
console.log(greeting);
