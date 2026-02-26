// 🔥 Practice 1
let car ={
    name:"Supra",
    brand :"Toyota",
    model :"MK-5"
};
console.log(car)

// 🔥 Practice 2
let students ={
    std1 : "Tony",
    std2: "steve"
}
students.std3 = "thor";
students.std2 = "steve rogers";
console.log(students)

// 🔥 Practice 3
let printer ={
    form:"Running",
    form1: "Stoped",
    greet: function() {
        console.log(`Car is ${this.form}.`)
    }
};
printer.greet();

// 🔥 Practice 4
let object ={
    innerObject :{
        key:"Hehe i am inside inner object."
    },
}
// console.log(object["innerObject"]["key"]); We also use this.
console.log(object.innerObject.key);

// ⭐ Day 06 Challenge
let users = [{ name: "Abeer", age: 17 },
{ name: "Steve", age: 45 },
{ name: "Tony", age: 43 },
{ name: "Harley", age: 10 },
{ name: "Tom", age: 14 }
];
for (let key in users) {
    if (users[key].age > 18) {
        console.log(`${users[key].name} is ${users[key].age} years old.`);
    }
}
console.log("These are Adults.")

// for (let user of users) {
//     if (user.age > 18) {
//         console.log(`${user.name} is ${user.age} years old.`);
//     }
// }