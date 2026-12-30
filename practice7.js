// question 2: Property Checking
// Create a book object with title, author and price.
// Check whether the object contains the properties author, publisher and price.

let book = {
  title : "Muna Madan",
  author : "Laxmi Prasad Devkota",
  price : 1000
};

console.log(Object.hasOwn(book, "author"));
console.log(Object.hasOwn(book, "publisher"));
console.log(Object.hasOwn(book, "price"));

//true means yes it has, false means no