// question 4: Display Keys and Values

// Create a mobile object with brand, model, price and color.
// Use a for...in loop to display the output in this format:
// brand: Samsung
// model: Galaxy S24
// price: 90000
// color: Black

let mobile = {
  brand : "Samsung",
  model : "Galaxy S24",
  price : 90000,
  color : "Black"
};

for (let m in mobile){
  console.log(m +":" +" " + mobile[m]);
}