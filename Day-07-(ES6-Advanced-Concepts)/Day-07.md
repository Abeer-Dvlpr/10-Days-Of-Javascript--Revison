# ⭐ Day 07 — ES6 Advanced Concepts
Today we focus on modern JS features that make code cleaner, shorter, and ready for React.

---
## ✅ 1. Template Literals (Backticks)
- Strings with variables directly inside.

```javascript
let name = "Abeer";
let age = 17;

console.log(`My name is ${name} and I am ${age} years old.`);
```
Old style:
 ```javascript
"My name is " + name + " and I am " + age + " years old"
```
## ✅ 2. Destructuring (Arrays & Objects)
### ⭐ Array Destructuring
```javascript
let numbers = [10,20,30];
let [a,b,c] = numbers;

console.log(a, b, c); // 10 20 30
```
### ⭐ Object Destructuring
```javascript
let person = { name: "Abeer", age: 16, city: "Karachi" };
let { name, age, city } = person;

console.log(name, age, city);
```


## ✅ 3. Default Parameters
Functions can have default values.
```javascript
function greet(name = "Guest") {
    console.log(`Hello ${name}`);
}
greet(); // Hello Guest
greet("Tony"); // Hello Tony
```
## ✅ 4. Rest & Spread Operator
### ⭐ Rest (gather multiple arguments into an array)
```javascript
function sum(...numbers) {
    return numbers.reduce((a,b) => a+b, 0);
}

console.log(sum(1,2,3,4)); // 10
```
### ⭐ Spread (expand array into elements)
```javascript
let arr1 = [1,2,3];
let arr2 = [...arr1, 4,5];
console.log(arr2); // [1,2,3,4,5]
```
## ✅ 5. Arrow Functions (Advanced)

Short, clean functions.

this works differently.
```javascript
const multiply = (a,b) => a*b;
console.log(multiply(5,6)); // 30
```
## ✅ 6. Object Property Shorthand
```javascript
let name = "Abeer";
let age = 16;

let person = { name, age };
console.log(person); // { name: "Abeer", age: 16 }
```
## ✅ 7. Enhanced Object Methods
```javascript
let user = {
    name: "Tony",
    greet() {
        console.log(`Hello ${this.name}`);
    }
};
user.greet(); // Hello Tony
```

---

[⬅️ Previous Day](../Day-06-(Objects)/Day-06.md) | [Next Day ➜](../Day-08-(DOM-Manipulation)/Day-08.md)