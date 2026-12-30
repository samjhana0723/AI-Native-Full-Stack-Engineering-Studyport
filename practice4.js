// 4. Create an Object with a Method
// Create an object named person with the following properties:
// - firstName
// - lastName
// - age
// Add a method named getFullName() inside the object that returns the person's full name.

let person = {
  firstName : "Krishna",
  lastName : "Chandra",
  age : 42,

  getFullName : function(){
    console.log("Full Name: "+ this.firstName +" " + this.lastName);
  }
};
person.getFullName();