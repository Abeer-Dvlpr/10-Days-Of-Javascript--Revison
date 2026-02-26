// 🔥 Practice 1
let name = "Abeer";
let age = 17;
const city = "Karachi";
let isStudent = true;
let language = "Urdu";
let work = null;
let what;
console.log("Name:", name, "\nAge:", age, "years", "\nCity:", city, "\nIs Student:", isStudent, "\nLanguage:", language);


// 🔥 Practice 2
 
console.log(typeof name); // string
console.log(typeof age); // number
console.log(typeof city); // string
console.log(typeof isStudent); // boolean
console.log(typeof language); // string
console.log(typeof work); // object (null is considered an object in JavaScript)
console.log(typeof what); // undefined

// 🔥 Practice 3
const firstName = "Abeer";
let num = 17;

firstName = "Ahmed"; // This will cause an error because firstName is a constant
num = 18; // This is allowed because num is a variable