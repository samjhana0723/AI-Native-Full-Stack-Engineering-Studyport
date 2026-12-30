// question 1. Create a product object with name, price and category.

// Perform the following operations:
// 1. Add a brand property.
// 2. Update the price.
// 3. Change the category.
// 4. Delete the brand property.
// 5. Print the final object.

let product = {
  name : "Car",
  price : 200000000,
  category : "Vehicle"
};

let additionalInfo = {
  brand : "Mercedes"
};

Object.assign(product, additionalInfo);
console.log(product);

product.price = 195000000;
product.category = "Transportation";
console.log(product);

delete product.brand;
console.log(product);

