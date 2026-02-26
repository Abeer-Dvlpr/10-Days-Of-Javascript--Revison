# ⭐ Day 04 — Functions (Reusable Code Power)

Today you learn how to write code once and use it again and again.

----

#### Think you of a funtion as:
👉 “A machine that takes input, does work, and gives output.”
## ✅ 1. What is a Function?
A function is a block of code designed to perform a specific task.

Instead of repeating code, we put it inside a function.
## ✅ 2. Basic Function Syntax
```javascript
function greet(){
   console.log("Hello Abeer");
}

greet();
```
Here:
- `function` --> Keyword
- `greet` --> Funtion name
- `()` --> Parameters
- `{}` --> Code block

👉 Function runs only when we call it.
## ✅ 3. Functions With Parameters
Parameters allow input.
```javascript
function greet(name){
    console.log("Hello " + name);
}
greet("Ali");
greet("Abeer");
```
- 👉 `name` is parameter
- 👉 `"Ali"` is argument
## ✅ 4. Return Keyword (Very Important)
Return sends value back.
```javascript
function add(a, b){
   return a + b;
}

let result = add(5, 3);
console.log(result);
```
Without `return` → function gives undefined.

## ✅ 5. Arrow Function (Modern JavaScript)
Shorter syntax:
```javascript
const greet = (name) => {
   console.log("Hello " + name);
};
```
Short version:
```javascript
 const add = (a, b) => a + b;
```
## ✅ 6. Function Expression
```javascript
const multiply = function(a, b){
   return a * b;
};
```
## ⭐ Important Concepts

✔️ Function runs only when called

✔️ Parameters = input

✔️ Return = output

✔️ Arrow functions = modern style

## 🎯 Real-Life Example
Imagine calculator:
```javascript
function square(num){
   return num * num;
}

console.log(square(4));
```
👉 Function = machine

👉 Input = 4

👉 Output = 16
---

[⬅️ Previous Day](../Day-03-(Loops)/Day-03.md) | [Next Day ➜](../Day-05-(Arrays)/Day-05.md)
