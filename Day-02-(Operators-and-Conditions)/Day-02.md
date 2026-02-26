# ⭐ Day 02 — Introduction: Operation and Conditions

Welcome to my JavaScript journey. Day 2 Today focuses on how to perform calculations and make decisions (basically, give brain🧠 to a program).

---
## ✅ 1. What is a JavaScript Operators?
Operators are symbols that perform operation on values or variables.
#### Think of them as:
👉 "Action buttons" that tell javaScript what to do.

Example:
```javascript
let a = 10;
let b = 5;

console.log(a+b);
```
Here:

- ```+``` is the operator
- it perfomrms addition

## ✅ 2. Arithmetic Operation(Math Time 😎)
These operators are used for mathematical calculations.

````javascript
let a = 10;
let b = 3;

// Addition
console.log(a + b); --> 13
// Subtraction
console.log(a - b); --> 7
// Multiplication
console.log(a * b); --> 30
// Division
console.log(a / b); --> 3.33
// Remainder
console.log(a % b); --> 1
````
## ✅ 3. Assignment Operators
These operators assign or update values.
````javascript
let score = 10; 
score+=5; // score = score + 5
console.log(score); --> 15

score -= 3; // score = score - 3
console.log(score); -- 12
````
👉 Saves time and makes code cleaner.

## ✅ 4. Comparison Operators
Comparison operators compare two values and return ```true``` or ```false```.
```javascript
console.log(10 > 5); --> true
console.log(10 < 5); --> false
console.log(10 == "10"); --> true
console.log(10 === "10");--> false
// note Ai add here <= >=
```
### ⭐ Important Difference
``` == ``` (Loose Equality)
Checks value only.

`===` (Strict Equality)
Checks value AND data type.

Example:
```javascript
5 == "5" --> true
5 === "5" --> false
```
👉 Developers prefer `===` because it is safer and avoids bugs.

# ✅ 5. Conditional Statements (Decision Making)
Conditional statements allow JavaScript to make choices.
## ⭐ if Statement
Runs code only if condition is true.
```javascript
let age = 18;

if(age >= 18){
   console.log("You can vote");
}
```
## ⭐ if...else Statement
Runs one block if condition is true and another if false.
```javascript
let age = 15;

if(age >= 18){
   console.log("Adult");
}else{
   console.log("Minor");
}
```
## ⭐ else if Statement
Used when there are multiple conditions.
```javascript
let marks = 75;

if(marks >= 80){
   console.log("Grade A");
}
else if(marks >= 60){
   console.log("Grade B");
}
else{
   console.log("Fail");
}
```
## 🎯 Real-Life Fun Example
Imagine:
```javascript
let weather = "rain";

if(weather === "rain"){
   console.log("Take umbrella ☔");
}else{
   console.log("Enjoy sunshine 😎");
}
```
JavaScript = Your smart assistant making decisions.

# ✅ 5. Logical Operators (Multiple Conditions Control)
Logical operators allow us to combine multiple conditions.

#### Think of them as:
👉 “Decision helpers” when one condition is not enough.
## ⭐ AND Operator (&&)
Returns true only if ALL conditions are true.
```javascript
let age = 20;
let hasID = true;

if(age >= 18 && hasID){
   console.log("Entry Allowed");
}
```
👉 Both conditions must be true.

Real-life example:
You can enter exam hall ONLY IF:
- You are registered
- You have ID card
## ⭐ OR Operator (||)
Returns true if at least one condition is true.
```javascript
let password = "1234";
let otp = "5678";

if(password === "1234" || otp === "5678"){
   console.log("Login Success");
}
```
👉 Only one correct condition is enough.
## ⭐ NOT Operator (!)
Reverses the result.
```javascript
let isLoggedIn = false;

if(!isLoggedIn){
   console.log("Please login first");
}
```
- 👉 ``!true`` → false
- 👉 ``!false`` → true

# ✅ 7. Truthy & Falsy Values (Very Useful Concept)
In Javascript some values automatically  behave false.

### ⭐ Falsy Values
```javascript
false
0
""
null
undefined
NaN
```
Example:
```javascript
let name = "";

if(name){
   console.log("Name exists");
}else{
   console.log("Name is empty");
}
```

---

# ✅ 8. Nested Conditions 
bacically its is a Condition inside Condition.

```javascript
let age = 20;
let hasID = true;

if(age >= 18){
   if(hasID){
      console.log("Entry Allowed");
   }
}
```

---

[⬅️ Previous Day](../Day-01-(Variables-and-Data-Types)/Day-01.md) | [Next Day ➜](../Day-03-(Loops)/Day-03.md)