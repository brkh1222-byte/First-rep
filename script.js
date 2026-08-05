let cartTotal = 140; // in $
let distance = 11; // in km
let userStatus = "Regular";
let couponCode;
let deliveryFee; // in $

if (userStatus === "VIP") {
  if (distance > 50) {
    console.log(5 + 10 + 80 + (distance - 50) * 2);
  } else {
    deliveryFee = 0;
  }
} else {
  if (cartTotal >= 150 && distance < 10) {
    deliveryFee = 0;
  } else if (cartTotal <= 150 && distance < 10) {
    deliveryFee = 5 + distance * 1;
  } else {
    deliveryFee = 5 + 10 + 2 * (distance - 10);
  }
}

if (couponCode === "halfship" && deliveryFee > 0) {
  deliveryFee = deliveryFee / 2;
}

console.log(deliveryFee);
