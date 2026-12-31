// // // Funtion: is a block of code to perform specific task
// // // It is used for re-usability.
// // // Function types:

// // // function with parameter without return value

// // // function add(a,b){  //a and b are parameters
// // //   console.log(a+b);
// // // }

// // // add(22,23);  //22 and 23 are arguments
// // // add(5,7);

// function with parameter with return value

function sub(a,b){
  return a-b;
}
let subtraction = sub(5,2);
let subtraction1 = sub(20,10);
console.log(subtraction);
console.log(subtraction1);

// // // // function without parameter without return value

// // function multiply() {
// //     let a = 10;
// //     let b = 20;

// //     let result = a * b;

// //     console.log("Multiplication:", result);
// // }

// // multiply();

// // // // Function without parameter with return value

// // // function even() {
// // //     let p = Number(prompt("Enter your number: "));

// // //     if (p % 2 == 0) {
// // //         return true;
// // //     }
// // //     else {
// // //         return false;
// // //     }
// // // }

// // // let result = even();
// // // console.log(result);

// // // ternary operator: it is shorthand of if-else 
// // //   // condition ? expression1 : expression2
// // // let age = 20;

// // // age >= 18 ? console.log("You are eligible to vote."): console.log("You are not eligible to vote.");


// // //Types of functions


// // function hello{
// //     console.log("hello girl");
// // }
// // hello();

// // // arrow function
// // //variable = () => {}
// //     //eg:
// // // let result = () => {
// // //     console.log(a+b);
// // //  }
// // //  result();

// // //or

// //  let result = (a,b) => a+b;
// //  console.log(result(2,3));

// //  // new keyword: for objects
// //  let a = "hello";
// //  let b = new String("hello");

// //  const x = {f: "first", s: "second", hello: "third"};  //use const for objects rather than let
// //     //dot notation for extracting value of any object
// //     console.log(c.hello);
// //     //bracket notation for extracting value of any object
// //     console.log(c[f]);

// //     //for assigning value in the object, we can use:
// //     c["s"] = "fourth";
// //     console.log(c);

// //     //property //method
// //     const object1 = {
// //         marks: "300",     //these are properties
// //         subject: function() { return "english"},  //these are methods, methods are functions inside objects
// //         student: ["sam", "ram", "hari"]
// //     }
// //     let result2 = object1.subject();
// //     console.log(object1.student[1]);   //prints ram

// //     //this => who called me

// //     const bankAccount = {
// //         krishna: {
// //             bankNo: 23,
// //             balance: 50000,
// //             balanceAdded: function(){
// //                 console.log(this.balance + 200);
// //             }
// //         },

// //     }


//     let welcome = {
//         name: "PK",
//         welcomeMessage: function(personName){
//             return `welcome ${personName} to the ${this.name}`
//         }
//     }
//     console.log(welcome.welcomeMessage("Samjhana"));  //bracket is used for methods while calling
//     console.log(welcome.welcomeMessage("Puja"));
//     console.log(welcome.name);    //bracket is not used for properties while calling