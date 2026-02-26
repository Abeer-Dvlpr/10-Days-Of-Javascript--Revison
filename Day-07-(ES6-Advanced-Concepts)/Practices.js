// 🔥 Practice 1
let firstName = "Abeer";
let lastName = "Ahmed";
let age = 17;
console.log(`My name is ${firstName} ${lastName} and I am ${age} years old.`)

// 🔥 Practice 2
let info = {
    name: "Abeer",
    city: "Karachi",
    country: "Pakistan"
};

let { name, country, city } = info;
console.log(name, country, city) 

// 🔥 Practice 3
function sum(...numbers) {
    return numbers.reduce((a,b) => a+b,0)
}
console.log(sum(1,2,3,4,5))

let arr = [1,2,3,4];
let arr2 = [...arr,5,6];
console.log(arr2);

// 🔥 Practice 4
greetUser = (name,age = 18) => {
    console.log(`Hello, ${name}! You are ${age} years old.`)
}
greetUser("Abeer");
greetUser("Ahmed", 25)

// ⭐ Day 07 Challenge
const users = [
  { name: "Ali", age: 20, city: "Faisalabad" },
  { name: "Abeer", age: 17, city: "Lahore" },
  { name: "Ahmed", age: 25, city: "Karachi" }
];

const printAdults = (userArray)=>{
    userArray.forEach(({name, age, city}) => {
        if(age > 18){
            console.log(`Name: ${name}, Age: ${age}, City: ${city}`);
        }
    });
}    
printAdults(users);

// const adults = users.filter(user => user.age > 18);
// adults.forEach(({name, age , city})=>{
//     console.log(`Name: ${name}, Age: ${age}, City: ${city}`);
// })