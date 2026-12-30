// 2. Update Object Properties
// Create an object named mobile with the following properties:
// - brand
// - model
// - price
// - color
// Perform the following operations:
// - Display the original mobile information.
// - Change the price of the mobile.
// - Update its color.
// - Add a new property named storage.
// - Display the updated object.

let mobile = {
  brand : "Samsung",
  model : "A90",
  price : 25000,
  color : "Golden"
};
console.log(mobile);

mobile.price = 20000;
mobile.color = "red";
console.log(mobile);

let additionalInfo = {
  storage : "64GB"
};

Object.assign(mobile, additionalInfo);
console.log(mobile);