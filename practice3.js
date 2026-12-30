// 3. Calculate Employee Salary
// Create an object named employee with the following properties:
// - name
// - basicSalary
// - bonus
// - tax
// Calculate the final salary using the formula:
// Final Salary = Basic Salary + Bonus - Tax
// Display the employee's name and final salary.

let employee = {
  name : "Shankar",
  basicSalary : 50000,
  bonus : 15000,
  tax : 2000
};

let finalSalary = employee.basicSalary + employee.bonus - employee.tax;

console.log("Employee's name: " +employee.name);
console.log("Employee's final salary: " +finalSalary);