// 5. Product Shopping Information
// Create an object named product with the following properties:
// - productName
// - price
// - quantity
// Perform the following operations:
// - Display the product name and price.
// - Calculate and display the total price (price × quantity).
// - Update the quantity.
// - Calculate and display the updated total price.

let product = {
  productName : "Eyeshadow",
  price : 900,
  quantity : 2
};

console.log("Product name: " +product.productName);
console.log("Product price: " +product.price);

let totalPrice = product.price * product.quantity;
console.log("Total price = " +totalPrice);

product["quantity"] = 5;  //updating the quantity
console.log(product);

let updatedTotalPrice = product.price * product.quantity;
console.log("The updated price = " +updatedTotalPrice);