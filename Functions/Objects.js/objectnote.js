let student = {
  name: "Sam",
  roll: 2,
  age: 16,
  address: "Babarmahal"
};

let additionalInfo = {
  semester: 8,
  email: "hujedarsamjhana@gmail.com"
};

Object.assign(student, additionalInfo);
console.log(Object.entries(student));

let date = new Date();
console.log(date);

//for in ---> loop through object keys
for (let p in student) { //student ma vako sabai keys p ma jaanxa
  console.log(p); //for displaying keys
  console.log(student[p]);  //dor displaying values
  console.log(`${i} : ${student[p]}`);   //for displaying boh at once
}

let {name, age, roll, email} = student;  //destructuring
console.log(name);