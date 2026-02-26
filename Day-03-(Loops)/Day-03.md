# ⭐ Day 03 — Loops (Repeating Tasks Automatically)
Welcome back! Today you will learn how to make JavaScript repeat tasks automatically instead of writing the same code again and again (lazy developer = smart developer 😎).

---
## ✅ 1. What are Loops?
loops allow us to repeat a block of code multiple times.
#### Think of them as:
👉 “Auto-repeat button” for your code.

Example:
Instead of writing:
```javascript
console.log("Hello");
console.log("Hello");
console.log("Hello");
```
We use a loop.

## ✅ 2. for Loop (Most Common Loop)
Used when know how many times we want to repeat someting.
### ⭐ Syntax
```javascript
for(start; condition; update){
    //looping Code
}
```

### ⭐ Example
```javascript
for( let i = 1; i <= 5; i++){
    console.log("Hello");
}
```
Explanation:
- `let i = 1` → starting point

- `i <= 5` → stopping condition

- `i++` → increase value

👉 Output prints "Hello" 5 times.
## ✅ 3. Printing Numbers Using Loop
```javascript
for(let i = 1; i <= 10; i++){
   console.log(i);
}
```
👉 Prints numbers from 1 to 10.

## ✅ 4. while Loop
Used when number of repetitions is unknown.
### ⭐ Syntax
```javascript
while(condition){
// code
}
```
### ⭐ Example
```javascript
let i = 1;
while(i<= 5){
console.log(i);
i++;
}
```
👉 Loop continues until condition becomes false.

## ✅ 5. do...while Loop
This loop runs code once before checking condition.
```javascript
let i = 1;

do{
   console.log(i);
   i++;
}while(i <= 5);
```
👉 Useful when code must run at least one time.

## ✅ 6. break Statement
Stops loop completely.
```javascript
for(let i = 1; i <= 10; i++){
   if(i === 5){
      break;
   }
   console.log(i);
}
```
👉 Loop stops when number becomes 5.
## ✅ 7. continue Statement
Skips current loop step.
```javascript
for(let i = 1; i <= 5; i++){
   if(i === 3){
      continue;
   }
   console.log(i);
}
```
👉 Number 3 will be skipped.

## 🎯 Real-Life Fun Example
Imagine counting pushups:
```javascript
for(let pushup = 1; pushup <= 10; pushup++){
   console.log("Pushup number " + pushup);
}
```

---

[⬅️ Previous Day](../Day-02-(Operators-and-Conditions)/Day-02.md) | [Next Day ➜](../Day-04-(Functions)/Day-04.md)