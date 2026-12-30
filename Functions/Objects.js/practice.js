let car = {
  first: {
    name : "Porsche"
  },
  second: {
    name : "BMW"
  },
  third:{
    name: "gio"
  }
}

for (let i in car){
  console.log(car[i].name + " brand")
}
