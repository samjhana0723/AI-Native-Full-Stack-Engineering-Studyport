// question 3: Rectangle Calculator
// Create a rectangle object with length and breadth.
// Create two methods:
// - calculateArea() returns the area.
// - calculatePerimeter() returns the perimeter.

let rectangle = {
  length : 10,
  breadth : 5,

  calculateArea : function(){
    return this.length * this.breadth;
  },

  calculatePerimeter : function(){
    return 2 * (this.length + this.breadth)
  }  
  
};

console.log("Area = " +rectangle.calculateArea());
console.log("Perimeter = " +rectangle.calculatePerimeter());

